const Text = () => {
  return (
    <div className="flex flex-col items-start text-left max-w-2xl z-20 font-sans">
      
      {/* Üst Badge - Daha İnce ve Zarif */}
      <div className="flex items-center gap-3 mb-6 mt-8">
        <div className="flex -space-x-2">
          {/* Küçük profil ikonları veya noktalar */}
          <div className="w-6 h-6 rounded-full border-2 border-[#700606] bg-[#c1a4a4] flex items-center justify-center text-[8px] text-white">CT</div>
          <div className="w-6 h-6 rounded-full border-2 border-[#700606] bg-[#c1a4a4]  flex items-center justify-center text-[8px] text-white">ÇT</div>
        </div>
        <span className="text-[11px] font-medium tracking-wider text-[#c1a4a4] uppercase">
         YKS Kocluk - Plan - Motivasyon - Takip
        </span>
      </div>

      {/* Ana Başlık - Tipografik Odaklı */}
      <div className="space-y-4">
        <h2 className="text-4xl  md:text-6xl font-medium tracking-tight text-white leading-tight">
          Sadece ders değil, <br />
          <span className="text-[#c2131c]">strateji</span> yönetiyoruz.
        </h2>
        
        <p className="text-base md:text-lg text-[#c1a4a4]  font-light leading-relaxed max-w-md">
          Cerrahpaşa ve Çapa vizyonuyla, hedefinize giden en kısa yolu verilerle analiz ediyoruz. <span className="text-neutral-200">Sınırlı kontenjan, yüksek odak.</span>
        </p>
      </div>

      {/* Aksiyon Alanı - Minimal Buton ve Bilgi */}
      <div className="flex flex-wrap items-center gap-6 mt-10">
        <button className="px-8 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#c2131c] hover:text-white transition-all duration-300 shadow-lg shadow-white/5">
           Ucretsiz Tanışma Randevusu Al
        </button>
        
        <div className="flex items-center gap-3 group cursor-default">
          <div className="h-10 w-[1px] bg-neutral-800 group-hover:bg-[#c2131c] transition-colors" />
          <div>
            <div className="flex gap-0.5 mb-0.5">
              {[1,2,3,4,5].map((s) => (
                <span key={s} className="text-[#c2131c] text-[10px]">✦</span>
              ))}
            </div>
            <p className="text-[11px] text-neutral-500 leading-none uppercase tracking-tighter">
              Kayıtlar <span className="text-white">Ocak</span> ayı için açık
            </p>
          </div>
        </div>
      </div>

      {/* Alt Bilgi - Sadeleştirilmiş Referans */}
      <div className="mt-12 pt-8 border-t border-white/5 w-full">
        <p className="text-[10px] text-neutral-600 uppercase tracking-[0.3em] mb-4">Referans Akademiler</p>
        <div className="flex gap-8 items-center opacity-40 grayscale contrast-125">
           <span className="text-sm font-semibold tracking-tighter text-white">CERRAHPAŞA</span>
           <span className="text-sm font-semibold tracking-tighter text-white">ÇAPA TIP</span>
           <span className="text-sm font-semibold tracking-tighter text-white">HACETTEPE</span>
        </div>
      </div>
    </div>
  );
};

export default Text;