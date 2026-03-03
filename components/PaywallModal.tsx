import React, { useState } from 'react';
import { Check, Star, ShieldCheck, X, Crown } from 'lucide-react';
import { Button } from './Button';

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubscribe: () => void;
}

export const PaywallModal: React.FC<PaywallModalProps> = ({ isOpen, onClose, onSubscribe }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleSubscribeClick = () => {
    setIsProcessing(true);
    // Simulate payment processing time
    setTimeout(() => {
      setIsProcessing(false);
      onSubscribe();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-fade-in-up">
        
        {/* Decorative Header Background */}
        <div className="bg-gradient-to-br from-rose-400 to-rose-600 p-8 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md mb-2 shadow-inner border border-white/30">
              <Crown className="w-8 h-8 text-white" fill="currentColor" />
            </div>
            <h2 className="font-serif text-3xl font-bold">Maternity Magic <span className="italic">Premium</span></h2>
            <p className="text-rose-100 font-medium">Unlock professional studio quality</p>
          </div>
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors bg-white/10 rounded-full p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="flex items-end justify-center gap-1 mb-8">
            <span className="text-5xl font-bold text-stone-800">$7.77</span>
            <span className="text-stone-500 font-medium mb-1">/ month</span>
          </div>

          <div className="space-y-4 mb-8">
            {[
              "Unlimited AI Photoshoots",
              "Access to All Premium Styles",
              "High-Resolution Downloads (8K)",
              "Commercial Usage Rights",
              "Priority Processing Speed"
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-stone-700">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <Check className="w-3 h-3" strokeWidth={3} />
                </div>
                <span className="text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <Button 
            onClick={handleSubscribeClick}
            isLoading={isProcessing}
            className="w-full bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 shadow-rose-200 shadow-lg text-lg py-4"
          >
            {isProcessing ? 'Processing...' : 'Subscribe Now'}
          </Button>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-stone-400">
            <ShieldCheck className="w-3 h-3" />
            <span>Secure payment encrypted with SSL</span>
          </div>
          
          <p className="text-center text-xs text-stone-400 mt-2">
            Cancel anytime. No questions asked.
          </p>
        </div>
      </div>
    </div>
  );
};