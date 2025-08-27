

import React from 'react';
import { MicrophoneIcon } from './icons/MicrophoneIcon';
import { CloseIcon } from './icons/CloseIcon';
import { useTranslation } from '../context/i18n';
import { MicrophoneOffIcon } from './icons/MicrophoneOffIcon';

interface VoiceAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  isListening: boolean;
  startListening: () => void;
  transcript: string;
  error: string | null;
}

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({
  isOpen,
  onClose,
  isListening,
  startListening,
  transcript,
  error,
}) => {
  const { t } = useTranslation();

  if (!isOpen) return null;

  const isPermissionError = error === 'permissionDenied';
  const Icon = isPermissionError ? MicrophoneOffIcon : MicrophoneIcon;
  const isButtonDisabled = isListening || isPermissionError;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-assistant-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg m-4 h-[50vh] max-h-[400px] flex flex-col justify-center items-center text-center p-8 relative"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <CloseIcon className="w-6 h-6" />
        </button>

        <h2 id="voice-assistant-title" className="text-2xl font-bold text-gray-800 mb-4">
          {t('header.voiceAssistant')}
        </h2>

        <button
          onClick={startListening}
          disabled={isButtonDisabled}
          className="relative w-40 h-40 flex items-center justify-center rounded-full transition-colors bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-gray-50 disabled:cursor-not-allowed"
          aria-label={t('voice.start_listening_label')}
        >
          <Icon className={`w-16 h-16 z-10 transition-colors ${isPermissionError ? 'text-red-500' : (isListening ? 'text-orange-500' : 'text-gray-400')}`} />
          {isListening && <div className="wave-anim z-0"></div>}
        </button>
        
        <p className={`mt-6 text-lg min-h-[5rem] px-4 ${error ? 'text-red-500 font-bold' : 'text-gray-600'}`}>
          {error ? t(`voice.error.${error}`) : (transcript || t('voice.listening'))}
        </p>
      </div>
    </div>
  );
};