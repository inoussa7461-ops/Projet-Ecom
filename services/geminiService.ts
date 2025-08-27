
import { GoogleGenAI, Type } from "@google/genai";
import { VoiceCommand, VoiceAction, Product, LocalizedString } from '../types';

const model = "gemini-2.5-flash";

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        action: {
            type: Type.STRING,
            enum: Object.values(VoiceAction),
            description: "The action the user wants to perform."
        },
        parameters: {
            type: Type.OBJECT,
            properties: {
                query: {
                    type: Type.STRING,
                    description: "The search term, if the action is SEARCH."
                },
                productName: {
                    type: Type.STRING,
                    description: "The name of the product, if the action is ADD_TO_CART or GET_PRODUCT_INFO."
                },
                categoryName: {
                    type: Type.STRING,
                    description: "The category name to filter by, if the action is FILTER_BY_CATEGORY. e.g. 'Robes', 'Pantalons'."
                },
                sortOrder: {
                    type: Type.STRING,
                    enum: ['price_asc', 'price_desc', 'rating_desc'],
                    description: "The sort order, if the action is SORT_PRODUCTS. 'price_asc' for 'moins cher', 'price_desc' for 'plus cher', 'rating_desc' for 'mieux notés'."
                },
                pageName: {
                    type: Type.STRING,
                    enum: ['home', 'admin_dashboard', 'client_dashboard', 'promotions', 'bestsellers'],
                    description: "The name of the page to navigate to. e.g. 'home', 'admin_dashboard'."
                },
                paymentMethod: {
                    type: Type.STRING,
                    enum: ['card', 'momo', 'transfer', 'paypal'],
                    description: "The payment method chosen by the user. e.g. 'card', 'paypal'."
                },
                infoType: {
                    type: Type.STRING,
                    enum: ['price', 'description', 'stock', 'sale_status'],
                    description: "The type of information requested about a product for GET_PRODUCT_INFO. e.g. 'price' for 'what's the price', 'description' for 'tell me about it'."
                }
            },
            description: "Parameters for the action."
        },
        responseText: {
            type: Type.STRING,
            description: "A short, friendly, and natural-sounding confirmation message for the user, in the same language as their query. e.g., 'Sure, searching for dresses.' or 'D'accord, j'ajoute la veste au panier.'"
        }
    },
    required: ["action", "parameters", "responseText"]
};

const createErrorCommand = (t: (key: string) => string, errorKey: string = 'voice.apiError'): VoiceCommand => ({
    action: VoiceAction.UNKNOWN,
    parameters: {},
    responseText: t(errorKey)
});

export const getVoiceCommand = async (
    transcript: string,
    products: Product[],
    getLocalized: (item: LocalizedString | string) => string,
    t: (key: string) => string
): Promise<VoiceCommand> => {
    const API_KEY = process.env.API_KEY;

    if (!API_KEY) {
      console.error("API_KEY environment variable not set. The application will not be able to contact the Gemini API.");
      return createErrorCommand(t, 'voice.apiKeyMissing');
    }

    const ai = new GoogleGenAI({ apiKey: API_KEY });

    const productNames = products
        .filter(p => !p.isArchived)
        .map(p => getLocalized(p.name))
        .join('; ');

    const systemInstruction = `You are a voice assistant for an e-commerce website 'BBKshop'.
    Your task is to analyze the user's vocal command and translate it into a structured JSON command.
    The list of available, visible products is: ${productNames}.

    The possible actions are:
    - SEARCH: When the user wants to find products. e.g., "cherche des robes bleues", "show me men's shoes".
    - VIEW_CART: When the user wants to see their shopping cart. e.g., "quel est mon panier", "voir mon panier".
    - CLOSE_CART: When the user wants to close the shopping cart view. e.g., "ferme le panier".
    - ADD_TO_CART: When the user wants to add a specific item to the cart. You must extract the product name. e.g., "ajoute la Veste en Cuir Végan au panier". **The extracted productName MUST EXACTLY MATCH one of the names from the available product list provided above.** If the user's query for a product is slightly different, find the closest match from the list and return its exact name.
    - CLEAR_SEARCH: When the user wants to clear the current search and see all products. e.g., "efface la recherche", "show everything".
    - CLOSE_ASSISTANT: When the user wants to dismiss the assistant. e.g., "annuler", "that's all", "fermer l'assistant".
    - FILTER_BY_CATEGORY: When the user wants to filter products by a specific category. e.g., "montre-moi seulement les hauts", "I want to see skirts". The categoryName parameter should be the category in French (e.g. 'Jupes', 'Hauts').
    - SORT_PRODUCTS: When the user wants to sort the products. e.g., "trie par prix croissant", "sort by top rated", "mets les plus chers en premier". Map to 'price_asc', 'price_desc', or 'rating_desc'.
    - GO_TO_PAGE: When the user wants to navigate to a specific page. Examples:
        - "va à l'accueil", "go to home" -> pageName: 'home'
        - "montre-moi les promotions" -> pageName: 'promotions'
        - "voir les meilleures ventes" -> pageName: 'bestsellers'
        - "espace administrateur", "go to admin dashboard" -> pageName: 'admin_dashboard'
        - "mon tableau de bord", "show my dashboard" -> pageName: 'client_dashboard'
    - START_CHECKOUT: When the user wants to start the payment process from the cart. e.g., "procéder au paiement", "checkout now", "je veux payer".
    - SELECT_PAYMENT_METHOD: After starting checkout, when the user specifies how they want to pay.
        - "payer par carte" -> paymentMethod: 'card'
        - "utiliser mobile money" -> paymentMethod: 'momo'
        - "je veux faire un virement" -> paymentMethod: 'transfer'
        - "je paye avec paypal" -> paymentMethod: 'paypal'
    - GET_PRODUCT_INFO: When the user asks a question about a specific product. You MUST extract the productName and the infoType.
        - "quel est le prix du T-shirt en Coton Bio" -> action: GET_PRODUCT_INFO, productName: "T-shirt en Coton Bio", infoType: "price"
        - "tell me about the Vegan Leather Jacket" -> action: GET_PRODUCT_INFO, productName: "Vegan Leather Jacket", infoType: "description"
        - "est-ce que le Pull en Laine Mérinos est en stock ?" -> action: GET_PRODUCT_INFO, productName: "Pull en Laine Mérinos", infoType: "stock"
        - "is the Floral Summer Dress on sale?" -> action: GET_PRODUCT_INFO, productName: "Floral Summer Dress", infoType: "sale_status"
    - UNKNOWN: If the command is unclear or not related to the available actions.

    If the user's language is not French, you must still translate the intent to the appropriate French-based parameters where required (like categoryName).

    Finally, you must provide a 'responseText'. This is a short, friendly confirmation message to say back to the user. **This responseText MUST be in the same language as the user's original transcript.**
    For actions that require the app to look up information (like GET_PRODUCT_INFO), the responseText should be a simple acknowledgement, like "Let me check that for you" or "Un instant, je vérifie.". The app will provide the detailed answer.
    For other actions, the responseText can be a direct confirmation like "OK, showing you dresses."`;
    
    try {
        const response = await ai.models.generateContent({
            model,
            contents: [{ role: 'user', parts: [{ text: transcript }] }],
            config: {
                systemInstruction,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                thinkingConfig: { thinkingBudget: 0 }
            },
        });

        const jsonText = response.text.trim();
        const command = JSON.parse(jsonText);

        if (Object.values(VoiceAction).includes(command.action) && command.responseText) {
            return command as VoiceCommand;
        } else {
            console.warn("Gemini returned invalid command structure:", command);
            return createErrorCommand(t);
        }
    } catch (error) {
        console.error("Error processing transcript with Gemini API:", error);
        return createErrorCommand(t);
    }
};
