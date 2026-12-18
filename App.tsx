import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import Home from './components/Home';
import GuidePage from './components/GuidePage';
import SupportPage from './components/SupportPage';
import TermsPage from './components/TermsPage';
import PrivacyPage from './components/PrivacyPage';
import GuaranteePage from './components/GuaranteePage';
import PrivateTradePage from './components/PrivateTradePage';
import { NavigationProvider, Page, getInitialPageFromUrl } from './NavigationContext';

function App({ initialPage }: { initialPage?: Page }) {
  const [currentPage, setCurrentPage] = useState<Page>(() => initialPage ?? getInitialPageFromUrl());

  return (
    <NavigationProvider currentPage={currentPage} setCurrentPage={setCurrentPage}>
      <div className="min-h-screen bg-[#010A13] text-white selection:bg-lol-gold selection:text-black font-sans flex flex-col">
        
        {/* Seller information remains available without signing in or running JS. */}
        <details className="group bg-[#091b2f] text-[#f4f7fb] border-b border-[#30455a]">
          <summary className="list-none cursor-pointer flex items-center justify-center gap-3 px-3 py-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300">
            <span className="font-bold text-[#f6d799]">내 롤 계정 팔기</span>
            <span className="border-l border-slate-500 pl-3">시세 확인과 판매 신청</span>
            <ChevronDown aria-hidden="true" className="h-4 w-4 group-open:rotate-180" />
          </summary>
          <div className="max-w-2xl mx-auto px-5 pt-2 pb-6 text-sm leading-6 break-keep">
            <p className="font-bold text-base text-[#f6d799]">직접 만든 롤 계정(1대주)만 신청할 수 있어요.</p>
            <p className="mt-2">로그인 후 라이엇 ID와 챔피언·스킨 수를 입력하면 예상 정산금이 나와요. 개수를 모르면 기본값으로 먼저 확인할 수 있어요. 신청 후에는 담당자가 계정에 로그인해 상태를 확인하며, 최종 정산금은 달라질 수 있어요.</p>
            <p className="mt-2">검토를 통과한 계정은 24시간 안에 판매가 완료되고, 판매 확정 시 포인트로 정산돼요. 현금 출금은 별도 신청이며 수수료가 붙습니다.</p>
            <p className="mt-2 text-slate-300">라이엇 이용약관은 계정 판매와 양도를 금지하며, 이용 제한 위험이 있습니다.</p>
            <div className="grid gap-3 sm:grid-cols-2 mt-4 text-center font-bold">
              <a className="rounded-md border border-[#a1b7ce] py-3 hover:underline" href="https://xn--bp2bs0ne3dj3ao4xing.net/?bmode=view&amp;idx=177107459&amp;utm_source=lolaccountshop_shop&amp;utm_medium=referral&amp;utm_campaign=lol_owner_20261219&amp;utm_content=guide">로그인 없이 신청 방법 보기</a>
              <a className="rounded-md bg-[#f6d799] text-[#091b2f] py-3 hover:underline" href="https://xn--bp2bs0ne3dj3ao4xing.com/sell?utm_source=lolaccountshop_shop&amp;utm_medium=referral&amp;utm_campaign=lol_owner_20261219&amp;utm_content=estimate">로그인 후 시세 확인하기</a>
            </div>
          </div>
        </details>

        {/* Header - Persistent */}
        <Header />

        <main className="flex-grow">
          {currentPage === 'home' && <Home />}
          {currentPage === 'guide' && <GuidePage />}
          {currentPage === 'support' && <SupportPage />}
          {currentPage === 'terms' && <TermsPage />}
          {currentPage === 'privacy' && <PrivacyPage />}
          {currentPage === 'guarantee' && <GuaranteePage />}
          {currentPage === 'private-trade' && <PrivateTradePage />}
        </main>
        
        {/* Footer - Persistent */}
        <Footer />
        <FloatingCTA />
      </div>
    </NavigationProvider>
  );
}

export default App;
