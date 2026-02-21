import { BenefitsSection } from "./components/BenefitsSection";
import { CtaBreak } from "./components/CtaBreak";
import { DifferenceSection } from "./components/DifferenceSection";
import { FaqSection } from "./components/FaqSection";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { JourneySection } from "./components/JourneySection";
import { Navbar } from "./components/Navbar";
import { PricingSection } from "./components/PricingSection";
import { ProblemSection } from "./components/ProblemSection";
import { SocialProof } from "./components/SocialProof";
import { SolutionSection } from "./components/SolutionSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { VideoSection } from "./components/VideoSection";
import { WhoForSection } from "./components/WhoForSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <CtaBreak
          title="Đã đến lúc ngừng tự trách mình."
          sub="Không phải bạn yếu kém. Bạn chỉ cần đúng hệ thống."
          ctaText="Thử 5 ngày miễn phí →"
          micro="100 người / đợt · Không cam kết dài hạn"
        />
        <SolutionSection />
        <VideoSection />
        <BenefitsSection />
        <SocialProof />
        <CtaBreak
          title="Bạn chỉ cần 30 phút hôm nay."
          sub="Không cần kế hoạch hoàn hảo. Không cần quyết tâm lớn lao. Chỉ cần bắt đầu."
          ctaText="Bắt đầu 5 ngày miễn phí →"
        />
        <JourneySection />
        <TestimonialsSection />
        <WhoForSection />
        <DifferenceSection />
        <CtaBreak
          title="Sẵn sàng thử?"
          sub="5 ngày. Miễn phí. Không ràng buộc. Xem mình có giữ được nhịp không."
          ctaText="Đăng ký ngay →"
        />
        <PricingSection />
        <FaqSection />
        <FinalCta />
        <Footer />
      </main>
    </>
  );
}
