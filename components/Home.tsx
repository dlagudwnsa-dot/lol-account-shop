import React from 'react';
import Hero from './Hero';
import QuickFinder from './QuickFinder'; 
import { CatalogLink } from './CatalogLink';
import Process from './Process';
import SafetyPolicy from './Safety';
import About from './About';
import FAQ from './FAQ';

const Home: React.FC = () => {
  return (
    <div className="animate-fade-in-up">
      <Hero />
      <QuickFinder />
      <section id="reviews-section" aria-label="입고 알림과 구매 후기" className="max-w-5xl mx-auto grid md:grid-cols-2 gap-5 px-5 pb-16 break-keep">
        <div className="bg-[#091b2f] border border-slate-700 rounded-xl p-6">
          <h2 className="text-xl font-bold text-[#f6d799]">찾는 티어가 없나요?</h2>
          <p className="mt-3 mb-4 leading-7 text-slate-200">본점 롤 목록에서 ‘입고 문자 알림’을 찾아 원하는 티어를 선택하세요. 매번 목록을 열어보지 않아도 돼요.</p>
          <CatalogLink placement="stock_alert_guide" className="inline-block py-3 text-white font-bold underline underline-offset-4">입고 알림이 있는 롤 목록 열기 →</CatalogLink>
        </div>
        <div className="bg-[#091b2f] border border-slate-700 rounded-xl p-6">
          <h2 className="text-xl font-bold text-[#f6d799]">구매 후기가 궁금하다면</h2>
          <p className="mt-3 mb-4 leading-7 text-slate-200">본점에 등록된 후기를 살펴보세요. 1대주 표시와 쇼핑몰 보증은 별개이므로 상품별 조건도 꼭 확인하세요.</p>
          <a href="https://xn--bp2bs0ne3dj3ao4xing.com/reviews?utm_source=lolaccountshop_shop&amp;utm_medium=owned_content&amp;utm_campaign=lol_catalog&amp;utm_content=reviews" className="inline-block py-3 text-white font-bold underline underline-offset-4">본점 구매 후기 읽기 →</a>
        </div>
      </section>
      <Process />
      <SafetyPolicy />
      <About />
      <FAQ />
    </div>
  );
};

export default Home;