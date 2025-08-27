

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Header } from './components/Header';
import { ProductGrid } from './components/ProductGrid';
import { Footer } from './components/Footer';
import { Cart } from './components/Cart';
import { mockProducts as initialProducts } from './data/products';
import { Product, CartItem, Testimonial, User, Order, PaymentStep, LocalizedString, VoiceAction } from './types';
import { FilterBar } from './components/FilterBar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { TestimonialsSection } from './components/BestSellersSection';
import { BestSellersPage } from './components/BestSellersPage';
import { mockTestimonials } from './data/testimonials';
import { AuthModal } from './components/AuthModal';
import { PaymentMethodSelectionModal } from './components/PaymentMethodSelectionModal';
import { CreditCardModal } from './components/CreditCardModal';
import { MobileMoneyModal } from './components/MobileMoneyModal';
import { BankTransferModal } from './components/BankTransferModal';
import { PayPalModal } from './components/PayPalModal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { useTranslation } from './context/i18n';
import { Hero } from './components/Hero';
import { PromoSection } from './components/PromoSection';
import { DashboardPage } from './components/DashboardPage';
import { OwnerDashboardPage } from './components/OwnerDashboardPage';
import { mockOrders as initialOrders } from './data/orders';
import { mockUsers } from './data/users';
import { formatPrice } from './utils/currency';
import { VoiceAssistant } from './components/VoiceAssistant';
import { useVoiceRecognition } from './hooks/useVoiceRecognition';
import { getVoiceCommand } from './services/geminiService';

type ActiveView = 'shop' | 'dashboard';
type AuthModalState = {
  isOpen: boolean;
  view: 'login' | 'signup';
  role: 'client' | 'owner';
  error: string | null;
  isProcessing: boolean;
}
type PendingAction = { type: 'ADD_TO_CART'; product: Product } | { type: 'CHECKOUT' };

const App: React.FC = () => {
  const { t, getLocalized, language, locale } = useTranslation();
  const [products, setProducts] = useState<Product[]>(() => initialProducts.filter(p => p.imageUrl));
  const [testimonials] = useState<Testimonial[]>(mockTestimonials);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [users, setUsers] = useState<User[]>(mockUsers);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  
  const [filters, setFilters] = useState<{ category: string | null }>({ category: null });
  const [sorting, setSorting] = useState<string>('default');
  const [promotionsOnly, setPromotionsOnly] = useState(false);
  const [bestSellersOnly, setBestSellersOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isShopPage, setIsShopPage] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authModal, setAuthModal] = useState<AuthModalState>({ isOpen: false, view: 'signup', role: 'client', error: null, isProcessing: false });
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
  
  const [activeView, setActiveView] = useState<ActiveView>('shop');

  const [paymentStep, setPaymentStep] = useState<PaymentStep>('closed');
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  // Voice Assistant State
  const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState(false);
  const {
      isListening,
      transcript,
      error: voiceError,
      startListening,
      hasRecognitionSupport,
      setTranscript,
  } = useVoiceRecognition(language);

  const categories = useMemo(() => ['Toutes', ...new Set(products.map(p => p.category))], [products]);

  const displayedProducts = useMemo(() => {
    let filtered = products.filter(p => !p.isArchived);

    if (promotionsOnly) {
      filtered = filtered.filter(p => typeof p.salePrice === 'number');
    }

    if (searchQuery) {
      filtered = filtered.filter(p =>
        getLocalized(p.name).toLowerCase().includes(searchQuery.toLowerCase()) ||
        t(`categories.${p.category}`).toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filters.category && filters.category !== 'Toutes') {
      const isParentCategory = ['Mode Femme', 'Mode Homme', 'Accessoires'].includes(filters.category);

      if (isParentCategory) {
        filtered = filtered.filter(p => p.parentCategories?.includes(filters.category as 'Mode Femme' | 'Mode Homme' | 'Accessoires'));
      } else {
        filtered = filtered.filter(p => p.category === filters.category);
      }
    }

    const sorted = [...filtered];
    switch (sorting) {
      case 'price_asc':
        sorted.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
        break;
      case 'price_desc':
        sorted.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
        break;
      case 'rating_desc':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return sorted;
  }, [searchQuery, products, filters, sorting, promotionsOnly, getLocalized, t]);

  const showShopIcons = isShopPage || bestSellersOnly || promotionsOnly;

  const isFilterActive = useMemo(() => {
    return (filters.category !== null && filters.category !== 'Toutes') || sorting !== 'default' || searchQuery !== '' || promotionsOnly;
  }, [filters.category, sorting, searchQuery, promotionsOnly]);
  
  const cartTotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + (item.salePrice ?? item.price) * item.quantity, 0);
  }, [cartItems]);

  useEffect(() => {
    if (bestSellersOnly || !isShopPage) {
        setIsLoading(false);
        return;
    }
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, filters, sorting, promotionsOnly, bestSellersOnly, isShopPage]);
  
  useEffect(() => {
    if (isShopPage && !bestSellersOnly && !promotionsOnly && productsRef.current) {
        const timer = setTimeout(() => {
            productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
        return () => clearTimeout(timer);
    }
  }, [isShopPage, bestSellersOnly, promotionsOnly]);

  const showNotification = useCallback((message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  }, []);
  
  const handleAddToCart = useCallback((product: Product) => {
    setCartItems(prevItems => {
      const exist = prevItems.find(item => item.id === product.id);
      if (exist) {
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
    showNotification(t('notifications.productAddedCart', { name: getLocalized(product.name) }));
  }, [t, getLocalized, showNotification]);

  const handleAddToCartRequest = useCallback((product: Product) => {
    if (!currentUser) {
      setPendingAction({ type: 'ADD_TO_CART', product });
      setAuthModal({ isOpen: true, view: 'signup', role: 'client', error: null, isProcessing: false });
    } else {
      handleAddToCart(product);
    }
  }, [currentUser, handleAddToCart]);
  
  const handleResetToHome = useCallback(() => {
    setIsShopPage(false);
    setBestSellersOnly(false);
    setPromotionsOnly(false);
    setFilters({ category: null });
    setSorting('default');
    setSearchQuery('');
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearActiveFilters = useCallback(() => {
    setBestSellersOnly(false);
    setPromotionsOnly(false);
    setFilters({ category: null });
    setSorting('default');
    setSearchQuery('');
  }, []);

  const handleNavCategoryClick = useCallback((category: string) => {
    setBestSellersOnly(false);
    setPromotionsOnly(false);
    setFilters({ category });
    setSearchQuery('');
    setSorting('default');
    setIsShopPage(true);
  }, []);

  const handleShowBestSellers = useCallback(() => {
      setBestSellersOnly(true);
      setPromotionsOnly(false);
      setIsShopPage(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleShowPromotions = useCallback(() => {
    setPromotionsOnly(true);
    setBestSellersOnly(false);
    setFilters({ category: null });
    setSearchQuery('');
    setSorting('default');
    setIsShopPage(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleShowDashboard = useCallback(() => {
    if (currentUser) {
        setActiveView('dashboard');
        window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [currentUser]);

  const handleSearchQueryChange = useCallback((query: string) => {
    setSearchQuery(query);
    setIsShopPage(true);
    setPromotionsOnly(false);
    setBestSellersOnly(false);
  }, []);

  const handleInitiateCheckout = useCallback(() => {
    if (!currentUser) {
      setPendingAction({ type: 'CHECKOUT' });
      setAuthModal({ isOpen: true, view: 'signup', role: 'client', error: null, isProcessing: false });
    } else {
      setIsCartOpen(false);
      setPaymentStep('selection');
    }
  }, [currentUser]);

  const handlePaymentMethodSelect = useCallback((method: 'card' | 'momo' | 'transfer' | 'paypal') => {
    setPaymentStep(method);
  }, []);
  
  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity < 1) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: number) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const handleBackToShop = () => {
    setPromotionsOnly(false);
    setBestSellersOnly(false);
    handleResetToHome();
  };
  
 const handleAuthSubmit = async (data: { name?: string; email: string; password?: string; rememberMe?: boolean }) => {
    setAuthModal(prev => ({...prev, isProcessing: true, error: null}));

    if (authModal.view === 'login') {
        const { email, password, role, rememberMe } = { email: data.email, password: data.password, role: authModal.role, rememberMe: data.rememberMe };
        
        const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);

        if (foundUser && password && foundUser.password === password) {
            setCurrentUser(foundUser);
            setAuthModal({ isOpen: false, view: 'login', role: 'client', error: null, isProcessing: false });
            showNotification(t('notifications.welcome', { name: foundUser.name.split(' ')[0] }));
            if (pendingAction) setPendingAction(null);
            
            if (role === 'owner') {
                handleShowDashboard();
            } else {
                 if (rememberMe) {
                    localStorage.setItem('bbkshop_remembered_email', email);
                } else {
                    localStorage.removeItem('bbkshop_remembered_email');
                }
                if (pendingAction) {
                    if (pendingAction.type === 'ADD_TO_CART') {
                        handleAddToCart(pendingAction.product);
                    } else if (pendingAction.type === 'CHECKOUT') {
                        setIsCartOpen(false);
                        setPaymentStep('selection');
                    }
                    setPendingAction(null);
                }
            }
        } else {
            setAuthModal(prev => ({ ...prev, error: t('notifications.loginFailed'), isProcessing: false }));
        }
    } else { // Signup
        const { name, email, password, role } = { name: data.name!, email: data.email, password: data.password!, role: authModal.role };
        const userExists = users.some(u => u.email === email);
        if (userExists) {
            setAuthModal(prev => ({...prev, error: t('notifications.emailExists'), isProcessing: false}));
            return;
        }

        const newUser: User = { id: `user-${Date.now()}`, name, email, password, role };
        setUsers(prev => [...prev, newUser]);
        
        showNotification(t('notifications.signupSuccessPleaseLogin'));
        setAuthModal(prev => ({...prev, view: 'login', error: null, isProcessing: false}));
    }
 };

  const handleLogout = useCallback((silent = false) => {
    if(currentUser && !silent) {
        showNotification(t('notifications.goodbye', { name: currentUser.name }));
    }
    setCurrentUser(null);
    setActiveView('shop');
  }, [currentUser, t, showNotification]);
  
  const handleAuthModalClose = () => {
    setAuthModal({ isOpen: false, view: 'login', role: 'client', error: null, isProcessing: false });
    setPendingAction(null);
  };
  
  const handleAdminLoginClick = useCallback(() => {
    setAuthModal({ isOpen: true, view: 'login', role: 'owner', error: null, isProcessing: false });
  }, []);
  
  const cartItemCount = useMemo(() => {
      return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  const handleShopNowClick = useCallback(() => {
    setIsShopPage(true);
    setBestSellersOnly(false);
    setPromotionsOnly(false);
    setFilters({ category: null });
    setSorting('default');
    setSearchQuery('');
  }, []);

  const handlePaymentSuccess = () => {
    const newOrder: Order = {
        id: `BBK-${Date.now()}`,
        user: currentUser!,
        items: cartItems,
        total: cartTotal,
        date: new Date().toLocaleDateString('fr-FR'),
        status: 'Processing',
    };
    setOrders(prev => [...prev, newOrder]);
    setCurrentOrder(newOrder);
    setCartItems([]);
    setPaymentStep('confirmation');
  };

  const handleClosePayment = () => {
    setPaymentStep('closed');
    setCurrentOrder(null);
  };

    const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
        setOrders(prev => prev.map(o => o.id === orderId ? {...o, status} : o));
        showNotification(t('notifications.orderUpdated', { id: orderId }));
    };

    const handleUpdateProduct = (updatedProduct: Product) => {
        setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
        showNotification(t('notifications.productUpdated', { name: getLocalized(updatedProduct.name) }));
    };

    const handleAddProduct = (newProductData: Omit<Product, 'id' | 'rating' | 'reviews'>) => {
        const newProduct: Product = {
            ...newProductData,
            id: Date.now(),
            rating: 0,
            reviews: 0,
            isArchived: false,
        };
        setProducts(prev => [newProduct, ...prev]);
        showNotification(t('notifications.productAdded', { name: getLocalized(newProduct.name) }));
    };

    const handleDeleteProduct = (productId: number) => {
        const productToDelete = products.find(p => p.id === productId);
        if (productToDelete) {
            setProducts(prev => prev.map(p => p.id === productId ? { ...p, isArchived: true } : p));
            showNotification(t('notifications.productDeleted', { name: getLocalized(productToDelete.name) }));
        }
    };
    
    const handleUpdateProfile = useCallback((updatedUser: User) => {
        setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
        setCurrentUser(updatedUser);
        showNotification(t('notifications.profileUpdated'));
    }, [t]);

    const speak = useCallback((text: string) => {
      if (!text) return;
      if (typeof window !== 'undefined' && window.speechSynthesis) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = locale;
          window.speechSynthesis.speak(utterance);
      }
    }, [locale]);

    const processFinalTranscript = useCallback(async (text: string) => {
      if (!text) return;

      setIsVoiceAssistantOpen(false);
      const command = await getVoiceCommand(text, products, getLocalized, t);
      
      console.log("Received command from Gemini:", command);
      speak(command.responseText);

      switch(command.action) {
          case VoiceAction.SEARCH:
              if (command.parameters.query) handleSearchQueryChange(command.parameters.query);
              break;
          case VoiceAction.CLEAR_SEARCH:
              handleClearActiveFilters();
              break;
          case VoiceAction.VIEW_CART:
              setIsCartOpen(true);
              break;
          case VoiceAction.CLOSE_CART:
              setIsCartOpen(false);
              break;
          case VoiceAction.ADD_TO_CART: {
              if (command.parameters.productName) {
                  const productToAdd = products.find(p => getLocalized(p.name).toLowerCase() === command.parameters.productName!.toLowerCase());
                  if (productToAdd) handleAddToCartRequest(productToAdd);
              }
              break;
          }
          case VoiceAction.FILTER_BY_CATEGORY:
              if (command.parameters.categoryName) handleNavCategoryClick(command.parameters.categoryName);
              break;
          case VoiceAction.SORT_PRODUCTS:
              if (command.parameters.sortOrder) setSorting(command.parameters.sortOrder);
              break;
          case VoiceAction.GO_TO_PAGE:
              if (command.parameters.pageName) {
                  switch (command.parameters.pageName) {
                      case 'home':
                          handleResetToHome();
                          break;
                      case 'promotions':
                          handleShowPromotions();
                          break;
                      case 'bestsellers':
                          handleShowBestSellers();
                          break;
                      case 'admin_dashboard':
                          if (currentUser?.role === 'owner') {
                              handleShowDashboard();
                          } else {
                              if (currentUser) {
                                  handleLogout(true);
                              }
                              handleAdminLoginClick();
                          }
                          break;
                      case 'client_dashboard':
                          if (currentUser?.role === 'client') {
                              handleShowDashboard();
                          } else {
                              if (currentUser) {
                                  handleLogout(true);
                              }
                              setAuthModal({ isOpen: true, view: 'login', role: 'client', error: null, isProcessing: false });
                          }
                          break;
                  }
              }
              break;
          case VoiceAction.START_CHECKOUT:
              handleInitiateCheckout();
              break;
          case VoiceAction.SELECT_PAYMENT_METHOD:
              if (command.parameters.paymentMethod && paymentStep === 'selection') {
                 handlePaymentMethodSelect(command.parameters.paymentMethod);
              }
              break;
          case VoiceAction.GET_PRODUCT_INFO: {
              if (command.parameters.productName && command.parameters.infoType) {
                  const product = products.find(p => getLocalized(p.name).toLowerCase() === command.parameters.productName!.toLowerCase());
                  let answer = '';
                  if (product) {
                      switch(command.parameters.infoType) {
                          case 'price':
                              answer = t('voice.answers.price', { name: getLocalized(product.name), price: formatPrice(product.salePrice ?? product.price, locale) });
                              break;
                          case 'description':
                              answer = t('voice.answers.description', { name: getLocalized(product.name), description: getLocalized(product.description) });
                              break;
                          case 'stock':
                              answer = t(product.stock > 0 ? 'voice.answers.stock' : 'voice.answers.stock_out', { name: getLocalized(product.name) });
                              break;
                          case 'sale_status':
                              answer = t(product.salePrice ? 'voice.answers.sale_status_on' : 'voice.answers.sale_status_off', { name: getLocalized(product.name) });
                              break;
                      }
                  } else {
                      answer = t('voice.answers.productNotFound', { name: command.parameters.productName });
                  }
                  setTimeout(() => speak(answer), 500);
              }
              break;
          }
          case VoiceAction.CLOSE_ASSISTANT:
              window.speechSynthesis.cancel();
              break;
          case VoiceAction.UNKNOWN:
          default:
              break;
      }
      setTranscript('');
    }, [products, getLocalized, t, speak, locale, handleSearchQueryChange, handleClearActiveFilters, handleAddToCartRequest, handleNavCategoryClick, setSorting, handleResetToHome, handleShowPromotions, handleShowBestSellers, handleShowDashboard, handleInitiateCheckout, paymentStep, handlePaymentMethodSelect, setTranscript, handleLogout, handleAdminLoginClick]);

    useEffect(() => {
        if (!isListening && transcript) {
            processFinalTranscript(transcript);
        }
    }, [isListening, transcript, processFinalTranscript]);
    
    const handleVoiceAssistantClick = () => {
        if (!hasRecognitionSupport) {
            showNotification(t('voice.unsupported'));
        } else {
            setIsVoiceAssistantOpen(true);
        }
    };

  const PageBanner: React.FC<{title: string, onBack: () => void}> = ({ title, onBack }) => {
    const isMainProductPage = title === t('home.ourProducts');

    return (
      <div className={`bg-white p-4 rounded-lg shadow-sm mb-8 flex flex-wrap items-center ${isMainProductPage ? 'justify-center' : 'justify-between'} gap-4`}>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center">{title}</h2>
          {!isMainProductPage && (
              <button onClick={onBack} className="text-sm font-medium text-orange-600 hover:text-orange-500 transition-colors">
                  {t('pageBanner.backToShop')}
              </button>
          )}
      </div>
    );
  };

  const renderShopView = () => (
      <div className="flex flex-col min-h-screen bg-gray-50">
          <Header
            cartItemCount={cartItemCount}
            onCartClick={() => setIsCartOpen(true)}
            onVoiceAssistantClick={handleVoiceAssistantClick}
            searchQuery={searchQuery}
            setSearchQuery={handleSearchQueryChange}
            onNavCategoryClick={handleNavCategoryClick}
            onResetToHome={handleResetToHome}
            onShowBestSellers={handleShowBestSellers}
            onShowPromotions={handleShowPromotions}
            categories={categories}
            currentUser={currentUser}
            onLogout={handleLogout}
            onShowDashboard={handleShowDashboard}
            showShopIcons={showShopIcons}
          />

          <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8">
            {!isShopPage && !bestSellersOnly && !promotionsOnly ? (
              <>
                <Hero onShopNowClick={handleShopNowClick} />
                <PromoSection onCategoryClick={handleNavCategoryClick} />
              </>
            ) : bestSellersOnly ? (
                <div className="pt-8">
                    <PageBanner title={t('pageBanner.bestSellersTitle')} onBack={handleBackToShop} />
                    <BestSellersPage
                      products={products}
                      testimonials={testimonials}
                      onProductClick={setSelectedProduct}
                    />
                </div>
            ) : (
              <div ref={productsRef} className="pt-8">
                <PageBanner title={promotionsOnly ? t('pageBanner.promotionsTitle') : t('home.ourProducts')} onBack={handleBackToShop} />
                <FilterBar
                  categories={categories}
                  currentFilter={filters.category || 'Toutes'}
                  onFilterChange={(cat) => handleNavCategoryClick(cat)}
                  currentSort={sorting}
                  onSortChange={setSorting}
                  onClear={handleClearActiveFilters}
                  isFilterActive={isFilterActive}
                />
                <ProductGrid
                  products={displayedProducts}
                  onAddToCart={handleAddToCartRequest}
                  onProductClick={setSelectedProduct}
                  isLoading={isLoading}
                  showSalePrice={promotionsOnly}
                />
              </div>
            )}
          </main>
          <Footer onAdminLoginClick={handleAdminLoginClick} currentUser={currentUser} />
      </div>
  );
  
  const renderDashboardView = () => (
    <>
      {currentUser?.role === 'owner' ? (
        <OwnerDashboardPage
          user={currentUser}
          orders={orders}
          products={products}
          customers={users.filter(u => u.role === 'client')}
          onBackToShop={handleResetToHome}
          onLogout={handleLogout}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onUpdateProduct={handleUpdateProduct}
          onAddProduct={handleAddProduct}
          onDeleteProduct={handleDeleteProduct}
        />
      ) : (
        <DashboardPage
          user={currentUser!}
          orders={orders.filter(o => o.user.id === currentUser?.id)}
          onBackToShop={handleResetToHome}
          onLogout={handleLogout}
          onUpdateProfile={handleUpdateProfile}
        />
      )}
    </>
  );

  return (
    <>
      {activeView === 'shop' ? renderShopView() : renderDashboardView()}

      {notification && (
        <div className="fixed bottom-5 right-5 bg-gray-800 text-white py-3 px-5 rounded-lg shadow-lg z-50 animate-fade-in-out">
          {notification}
        </div>
      )}

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onExploreAll={handleShopNowClick}
        onShowPromotions={handleShowPromotions}
        onCheckout={handleInitiateCheckout}
      />

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCartRequest}
        />
      )}

      <AuthModal
        isOpen={authModal.isOpen}
        view={authModal.view}
        role={authModal.role}
        error={authModal.error}
        isProcessing={authModal.isProcessing}
        onClose={handleAuthModalClose}
        onSwitchView={(view) => setAuthModal(prev => ({...prev, view, error: null}))}
        onSubmit={handleAuthSubmit}
      />
      
      {paymentStep === 'selection' && (
          <PaymentMethodSelectionModal
            onClose={handleClosePayment}
            onSelectMethod={handlePaymentMethodSelect}
          />
      )}
      {paymentStep === 'card' && (
          <CreditCardModal
            onClose={handleClosePayment}
            onPaymentSuccess={handlePaymentSuccess}
            total={cartTotal}
          />
      )}
      {paymentStep === 'momo' && (
          <MobileMoneyModal
            onClose={handleClosePayment}
            onPaymentSuccess={handlePaymentSuccess}
            total={cartTotal}
          />
      )}
      {paymentStep === 'transfer' && (
          <BankTransferModal
            onClose={handleClosePayment}
            onPaymentSuccess={handlePaymentSuccess}
            total={cartTotal}
          />
      )}
      {paymentStep === 'paypal' && (
          <PayPalModal
            onClose={handleClosePayment}
            onPaymentSuccess={handlePaymentSuccess}
            total={cartTotal}
          />
      )}
      {paymentStep === 'confirmation' && currentOrder && (
          <OrderConfirmationModal
            order={currentOrder}
            onClose={handleClosePayment}
          />
      )}

      <VoiceAssistant
        isOpen={isVoiceAssistantOpen}
        onClose={() => setIsVoiceAssistantOpen(false)}
        isListening={isListening}
        startListening={startListening}
        transcript={transcript}
        error={voiceError}
      />
    </>
  );
};

export default App;