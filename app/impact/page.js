"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const GOFUNDME_URL = "https://gofund.me/8f91590e5";

export default function ImpactPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen bg-white">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="h-[76px] flex items-center justify-between px-4 lg:px-16">
          <Link href="/" onClick={closeMenu}>
            <Image src="/logo.png" alt="logo" width={70} height={70} className="object-contain" />
          </Link>
          <div className="hidden md:flex items-center gap-7 font-semibold text-[15px] text-[#00BFFF]">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/programs">Programs</Link>
            <Link href="/impact" className="text-[#6C3BAA]">Impact</Link>
            <Link href="/get-involved">Get Involved</Link>
            <button onClick={() => window.open(GOFUNDME_URL)} className="bg-[#6C3BAA] text-white px-6 py-2.5 rounded-lg ml-2">DONATE</button>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-3xl text-[#00BFFF] px-2">
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t flex flex-col px-6 py-4 gap-4 font-semibold text-[16px] text-[#00BFFF]">
            <Link href="/" onClick={closeMenu}>Home</Link>
            <Link href="/about" onClick={closeMenu}>About</Link>
            <Link href="/programs" onClick={closeMenu}>Programs</Link>
            <Link href="/impact" onClick={closeMenu} className="text-[#6C3BAA]">Impact</Link>
            <Link href="/get-involved" onClick={closeMenu}>Get Involved</Link>
            <button onClick={() => window.open(GOFUNDME_URL)} className="bg-[#6C3BAA] text-white px-6 py-3 rounded-lg text-center">DONATE ON GOFUNDME</button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <div className="bg-[#6C3BAA] text-white py-16 px-6 lg:px-20 text-center">
        <h1 className="text-[40px] font-black leading-tight">Our Impact<br/>100+ Children Today, 200+ Tomorrow</h1>
        <p className="mt-4 text-[15px] max-w-[600px] mx-auto text-white font-bold">
          Started 1 January 2024 by Ssemwogerere Edward in Nsambya slum. Today in Makindye, Kipamba, Kampala Uganda we provide education & food for 100+ children. Our goal is to add 100+ more every year.
        </p>
        <button onClick={() => window.open(GOFUNDME_URL)} className="bg-white text-[#6C3BAA] px-8 py-3.5 rounded-xl font-black text-sm mt-6">❤️ DONATE ON GOFUNDME</button>
      </div>

      {/* NUMBERS */}
      <div className="px-6 lg:px-20 py-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#F6F7F9] rounded-xl p-6 text-center border-t-4 border-t-[#00BFFF]">
          <div className="font-black text-[36px] text-[#00BFFF]">100+</div>
          <div className="font-black text-sm text-black">Children Helped</div>
          <div className="text-[12px] text-black font-bold mt-1">Education + Food in Makindye, Kipamba</div>
        </div>
        <div className="bg-[#F6F7F9] rounded-xl p-6 text-center border-t-4 border-t-[#6C3BAA]">
          <div className="font-black text-[36px] text-[#6C3BAA]">2</div>
          <div className="font-black text-sm text-black">Programs</div>
          <div className="text-[12px] text-black font-bold mt-1">Education & Food Daily</div>
        </div>
        <div className="bg-[#F6F7F9] rounded-xl p-6 text-center border-t-4 border-t-[#00BFFF]">
          <div className="font-black text-[36px] text-[#00BFFF]">1</div>
          <div className="font-black text-sm text-black">Own School</div>
          <div className="text-[12px] text-black font-bold mt-1">Makindye, Kipamba, Kampala Uganda</div>
        </div>
        <div className="bg-[#F6F7F9] rounded-xl p-6 text-center border-t-4 border-t-[#6C3BAA]">
          <div className="font-black text-[36px] text-[#6C3BAA]">100+</div>
          <div className="font-black text-sm text-black">Goal Per Year</div>
          <div className="text-[12px] text-black font-bold mt-1">Add 100+ more children yearly</div>
        </div>
      </div>

      {/* GRADUATION + SWIMMING */}
      <div className="px-6 lg:px-20 pb-4">
        <h2 className="text-center font-black text-[28px] text-[#6C3BAA]">🎓 Top Class Graduation</h2>
        <p className="text-center text-black font-bold text-sm mt-2">Our Top Class kids graduated in Makindye, Kipamba — proof your support is working!</p>
        <div className="relative w-full max-w-4xl mx-auto h-[400px] rounded-xl overflow-hidden bg-gray-100 border mt-8">
          <Image src="/grad.jpg" fill alt="Top Class Graduation - Creative Minds Initiative Uganda" className="object-cover" />
        </div>
        <p className="text-[12px] text-black font-bold text-center mt-2">Top Class Graduation - Makindye, Kipamba</p>

        <h2 className="text-center font-black text-[28px] text-[#00BFFF] mt-14">🏊 Swimming Day - Learning & Fun</h2>
        <p className="text-center text-black font-bold text-sm mt-2">Our children also learn swimming, confidence, and teamwork.</p>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-8">
          <div className="relative h-[300px] rounded-xl overflow-hidden bg-gray-100 border">
            <Image src="/swim1.jpg" fill alt="Children swimming" className="object-cover" />
          </div>
          <div className="relative h-[300px] rounded-xl overflow-hidden bg-gray-100 border">
            <Image src="/Swim2.jpg" fill alt="Children swimming day" className="object-cover" />
          </div>
        </div>
        <p className="text-[12px] text-black font-bold text-center mt-2">Swimming Day - Our children learning and having fun</p>
      </div>

      {/* NEW STORY - BIGGER SPACE / MORE CLASSROOMS UP TO PRIMARY 7 */}
      <div className="px-6 lg:px-20 pb-4">
        <div className="bg-[#F6F7F9] rounded-xl p-6 md:p-8 border-l-4 border-l-[#6C3BAA] shadow">
          <h2 className="font-black text-[24px] text-[#6C3BAA]">We Have A Bigger Space - Help Us Build More Classrooms</h2>
          <p className="text-black text-[15px] mt-4 leading-relaxed font-medium">
            We have a bigger space in Makindye, Kipamba and we would love to extend and build more classrooms.<br/><br/>
            Right now we only have only 7 classes from baby class to primary 4 class. Our children are growing, and they need to continue learning in the same school where they are loved and cared for.<br/><br/>
            <span className="font-black">We would wish to extend more classrooms up to primary 7 such that the children can get a complete education.</span><br/><br/>
            If our children stop at primary 4, their education is not complete. They will have to leave our school and look for another school they cannot afford. But if we build up to primary 7, they can finish primary school here, with food, books, and teachers who care - and succeed in life.<br/><br/>
            <span className="font-black text-[#00BFFF]">Your support will help us build those new classrooms - from primary 5, primary 6, up to primary 7.</span>
          </p>
          <button onClick={() => window.open(GOFUNDME_URL)} className="bg-[#00A651] text-white px-6 py-3 rounded-lg font-black text-sm mt-5">❤️ HELP US BUILD MORE CLASSROOMS</button>
        </div>
      </div>

      {/* STORY + IMAGE7 */}
      <div className="grid lg:grid-cols-2 gap-10 px-6 lg:px-20 py-10 items-start">
        <div>
          <h2 className="font-black text-[26px] text-[#00BFFF]">What We Have Done So Far</h2>
          <p className="text-black text-[15px] mt-4 leading-relaxed font-medium">
            I, <span className="font-black">Ssemwogerere Edward</span>, used to stay in Nsambya slum area. I watched many kids suffering - no education, no food, not healthy because even their parents couldn&apos;t afford to take care of them.<br/><br/>
            On <span className="font-black">1 January 2024</span>, I promised when I get a better life and connections, I will start my own NGO. That became Creative Minds Initiative Uganda.<br/><br/>
            Paying fees in other schools was too expensive. So <span className="font-black text-[#6C3BAA]">I bought land and built our own school in Makindye, Kipamba, Kampala Uganda.</span><br/><br/>
            <span className="font-black">Today we have provided education and food for 100+ children.</span> Every day they come to our Makindye Kipamba school - they get books, they learn to read, and they get posho, beans, rice, porridge. For many, it is the only meal.<br/><br/>
            We were all born to succeed. These 100+ children now know they matter, someone cares, and they have incredible potential.
          </p>

          <div className="bg-white border-l-4 border-l-[#6C3BAA] shadow p-5 mt-6 rounded-r-xl border border-gray-200">
            <h3 className="font-black text-[#6C3BAA] text-[16px]">🎯 Our Goal: Add 100+ More Children Every Year</h3>
            <p className="text-[14px] text-black mt-2 leading-relaxed font-medium">
              We have land, we have a school, we have 100+ children. But in Nsambya and Makindye, hundreds more are still suffering - no food, no education.<br/><br/>
              <span className="font-black">If we get a hand to help us, we will add 100+ more children every year.</span><br/>
              Year 1 (2024-2025): 100+ children ✅ Done<br/>
              Year 2 (2026): 200+ children - Need your help<br/>
              Year 3 (2027): 300 children - With more classrooms<br/><br/>
              Your donation is not just food or books - it is a future. $10 feeds 5 children for a week. $20 buys books for 10 children. $30 supports 1 child for a whole month.
            </p>
          </div>

          <div className="flex gap-3 mt-6 flex-wrap">
            <button onClick={() => window.open(GOFUNDME_URL)} className="bg-[#00A651] text-white px-6 py-3 rounded-lg font-black text-sm">❤️ DONATE ON GOFUNDME</button>
            <button onClick={() => window.open('https://wa.me/256795624752?text=Hello Edward, I saw your Impact page - 100+ children helped - I want to help add 100+ more')} className="bg-[#6C3BAA] text-white px-6 py-3 rounded-lg font-black text-sm">HELP US ADD 100+ MORE - 0795624752</button>
            <button onClick={() => window.open('https://wa.me/256753988127?text=Hello Edward, I saw your Impact page - I want to support')} className="bg-[#00BFFF] text-white px-6 py-3 rounded-lg font-black text-sm">DONATE: 0753988127</button>
          </div>
          <Link href="/" className="inline-block bg-[#00BFFF] text-white font-black px-6 py-2.5 rounded-lg mt-6 text-sm">← BACK TO HOME</Link>
        </div>

        <div className="space-y-4">
          <div className="relative h-[420px] rounded-xl overflow-hidden bg-gray-100 border">
            <Image src="/image7.jpg" fill alt="100+ children helped in Makindye Kipamba" className="object-cover" />
          </div>
          <p className="text-[12px] text-black font-bold text-center">📸 100+ children receiving education & food in our Makindye, Kipamba school - 1 January 2024 to Now</p>
          
          <div className="bg-[#00BFFF] text-white rounded-xl p-5 text-center">
            <div className="font-black text-[22px]">Be Part Of The Next 100+</div>
            <p className="text-[13px] mt-2 text-white font-bold">Every child we add needs food + books + uniform. We have the land. We need your hand.</p>
            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="bg-white text-[#00BFFF] rounded-lg p-2"><div className="font-black text-sm">$10</div><div className="text-[10px] font-bold">Feeds 5 / week</div></div>
              <div className="bg-white text-[#00BFFF] rounded-lg p-2"><div className="font-black text-sm">$20</div><div className="text-[10px] font-bold">Books for 10</div></div>
              <div className="bg-white text-[#00BFFF] rounded-lg p-2"><div className="font-black text-sm">$30</div><div className="text-[10px] font-bold">1 child / month</div></div>
            </div>
            <button onClick={() => window.open(GOFUNDME_URL)} className="w-full bg-[#00A651] text-white font-black py-3 rounded-xl text-sm mt-4">❤️ DONATE ON GOFUNDME</button>
          </div>
        </div>
      </div>

      <footer className="bg-white text-black font-bold text-[11px] py-6 text-center border-t">© 2026 Creative Minds Initiative Uganda • Founder: Ssemwogerere Edward • +256795624752 / +256753988127 • Impact: 100+ Children • Founded 1 January 2024 • Goal: +100+ Every Year • Makindye, Kipamba, Kampala Uganda • <a href={GOFUNDME_URL} target="_blank" className="text-[#00A651] underline">GoFundMe Campaign</a> • <Link href="/" className="text-[#00BFFF]">Back to Home</Link></footer>
    </main>
  );
}