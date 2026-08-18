import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Star, ThumbsUp, Camera, Check } from 'lucide-react';

interface RatingModalProps {
  orderId: string;
  partnerName: string;
  onClose: () => void;
}

export const RatingModal: React.FC<RatingModalProps> = ({ orderId, partnerName, onClose }) => {
  const { submitRating } = useApp();

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewText, setReviewText] = useState<string>('Pak Dedi bekerja sangat cepat, ramah, dan rumput terpotong sangat rapi sampai ke sudut halaman!');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Hasil Rapi', 'Tepat Waktu', 'Ramah & Sopan']);

  const availableTags = [
    'Hasil Rapi',
    'Tepat Waktu',
    'Ramah & Sopan',
    'Alat Lengkap',
    'Bersih Sampai Tuntas',
    'Komunikasi Baik'
  ];

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(prev => prev.filter(t => t !== tag));
    } else {
      setSelectedTags(prev => [...prev, tag]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitRating(orderId, rating, reviewText, selectedTags);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-slate-200 shadow-2xl space-y-6">
        
        <div className="text-center space-y-2">
          <span className="text-3xl">⭐</span>
          <h3 className="text-xl font-extrabold text-slate-900">Beri Ulasan untuk {partnerName}</h3>
          <p className="text-slate-500 text-xs">Penilaian Anda membantu menjaga kualitas mitra terpercaya di platform</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Star Selector */}
          <div className="flex justify-center items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                className="p-1 transition-transform hover:scale-125 focus:outline-none"
              >
                <Star
                  className={`w-8 h-8 ${
                    (hoverRating || rating) >= star
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Preset Compliment Tags */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">Apa yang Anda sukai dari pengerjaan ini?</label>
            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all ${
                      isSelected
                        ? 'bg-brand-600 text-white font-bold shadow'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 inline mr-1" />}
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Comment text */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700">Ulasan & Komentar Tambahan</label>
            <textarea
              rows={3}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Ceritakan pengalaman Anda..."
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-brand-500"
            />
          </div>

          {/* Action buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Batal
            </button>
            <button
              type="submit"
              className="bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs px-6 py-2.5 rounded-xl transition-all shadow"
            >
              Kirim Ulasan Bintang {rating}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
