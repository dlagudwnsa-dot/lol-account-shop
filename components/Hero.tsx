import { CatalogLink } from './CatalogLink';
import React from 'react';
import { ArrowRight, ShieldCheck, Zap, UserCheck, MessageCircle } from 'lucide-react';

const Hero: React.FC = () => {


  return (
    <div className="relative w-full min-h-[490px] md:min-h-[760px] bg-[#010A13] flex flex-col md:flex-row items-center overflow-hidden">
      
      {/* BACKGROUND IMAGE LAYER */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-[center_top] transition-transform duration-1000 ease-out md:hover:scale-105"
        style={{
          backgroundImage: `url('https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Morgana_39.jpg')`,
          filter: 'blur(0px) saturate(1.3) brightness(1.1) contrast(1.2)', 
          transform: 'scale(1.05)',
        }}
      ></div>

      {/* SMART OVERLAYS */}
      <div className="absolute inset-0 z-0 bg-purple-500/10 mix-blend-overlay pointer-events-none"></div>
      <div className="absolute inset-0 bg-black/60 md:bg-black/40 z-0 pointer-events-none"></div>
      <div className="absolute inset-y-0 left-0 w-full md:w-[70%] bg-gradient-to-t md:bg-gradient-to-r from-[#010A13] via-[#010A13]/80 md:via-[#010A13]/60 to-transparent z-0 pointer-events-none"></div>
      
      {/* CONTENT LAYER */}
      {/* Unified Container: max-w-[1320px] + mx-auto + px-4 md:px-8 */}
      <div className="relative z-20 w-full max-w-[1320px] mx-auto px-4 md:px-8 flex-grow flex flex-col justify-center pt-10 pb-14 md:pt-16 md:pb-36">
        <div className="animate-fade-in-up space-y-6 md:space-y-8 max-w-3xl relative pointer-events-none">
          
          <h1 className="font-sans font-black leading-tight text-white drop-shadow-lg">
            <span className="block text-[#f6d799] text-base md:text-xl mb-3">롤 계정 판매 사이트 · 롤어카운트샵</span>
            <span className="block text-[clamp(1.625rem,8.6vw,2.25rem)] md:text-6xl tracking-tight">원하는 티어 찾기부터<br />내 롤 계정 팔기까지</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-gray-100 font-light leading-relaxed max-w-lg select-none drop-shadow-[0_2px_4px_rgba(0,0,0,1)] bg-black/20 p-2 rounded-lg backdrop-blur-[2px]">
             구매할 땐 <strong className="text-white">서버와 현재 티어</strong>, 보증과 이용 제한을 확인하세요. 직접 만든 계정이라면 판매 신청 전 예상 정산금을 확인할 수 있어요.
          </p>

          {/* USP Badges - Grid adjusted for mobile to prevent overflow */}
          <div className="hidden sm:grid sm:grid-cols-2 gap-3 py-2 select-none pointer-events-auto">
            {[
              { icon: ShieldCheck, text: "상품별 1대주 표시", color: "text-emerald-400" },
              { icon: Zap, text: "결제 즉시 자동 인도", color: "text-yellow-400" },
              { icon: UserCheck, text: "보증 대상 확인", color: "text-blue-400" },
              { icon: MessageCircle, text: "운영자 직접 응대", color: "text-pink-400" },
            ].map((usp, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-[#091428]/80 border border-white/10 rounded-lg px-3 py-2 backdrop-blur-md shadow-lg hover:bg-[#091428] transition-colors group">
                <usp.icon className={`w-4 h-4 ${usp.color} drop-shadow-[0_0_5px_rgba(0,0,0,1)]`} />
                <span className="text-sm text-gray-100 font-medium drop-shadow-md">{usp.text}</span>
              </div>
            ))}
          </div>

          {/* Buttons - Full width on mobile, proper stacking */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4 pointer-events-auto w-full sm:w-auto pb-4">
            <CatalogLink placement="hero" className="inline-flex items-center justify-center gap-2 relative px-8 py-3 font-serif font-bold uppercase tracking-wider transition-all duration-300 group clip-path-hextech text-base md:text-lg px-10 py-4 bg-[#C8AA6E] text-black border-none hover:bg-[#D4B982] shadow-[0_0_30px_rgba(200,170,110,0.3)] hover:shadow-[0_0_50px_rgba(200,170,110,0.5)] font-black w-full sm:w-auto">
              롤 계정 목록 보기 <ArrowRight className="w-5 h-5 ml-1" />
            </CatalogLink>
            <a href="https://xn--bp2bs0ne3dj3ao4xing.net/?bmode=view&amp;idx=177107459&amp;utm_source=lolaccountshop_shop&amp;utm_medium=referral&amp;utm_campaign=lol_owner_20261219&amp;utm_content=hero_guide"
              className="inline-flex items-center justify-center gap-2 text-base md:text-lg px-8 py-4 font-bold border border-lol-gold bg-[#091b2f] text-[#f6d799] hover:underline w-full sm:w-auto">
              내 롤 계정 판매 방법 <ArrowRight aria-hidden="true" className="w-5 h-5" />
            </a>
          </div>
          
        </div>
      </div>

      {/* Scroll Indicator - Hidden on small mobile screens to prevent overlap */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex-col items-center gap-3 opacity-80 hover:opacity-100 transition-opacity cursor-pointer pointer-events-auto group hidden md:flex">
        <span className="text-[10px] tracking-[0.3em] text-lol-gold uppercase font-bold group-hover:tracking-[0.4em] transition-all drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">Scroll Down</span>
        <div className="w-6 h-10 border-2 border-lol-gold/50 rounded-full flex justify-center p-1 shadow-[0_0_15px_rgba(200,170,110,0.2)] bg-black/40 backdrop-blur-sm">
          <div className="w-1 h-2 bg-lol-gold rounded-full animate-[bounce_1.5s_infinite]"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;