import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CheckCircle, Coffee, Package, Users, Wand2, ArrowRight, Phone } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-creamy-white text-stone-800">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="home"
          className="relative w-full h-[80vh] md:h-[90vh] bg-cover bg-center bg-fixed"
          style={{ backgroundImage: "url('/images/hero-jahla.png')" }}
        >
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative container mx-auto h-full flex flex-col items-center justify-center text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tighter">
              مشروب الخليل – الانتعاش العُماني الذي يسرّسحك
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-white/90">
              قهوة باردة ممزوجة بالباشن فروت، تُقدَّم في جحلة فخارية أصيلة… لأن ضيوفك يستحقون تجربة لا تُنسى.
            </p>
            <Button
              size="lg"
              className="mt-8 bg-cooling-turquoise hover:bg-cooling-turquoise/90 text-white font-bold text-lg px-8 py-6"
            >
              اطلب عيّنة مجانية <ArrowRight className="mr-2 h-5 w-5 -scale-x-100" />
            </Button>
          </div>
        </section>

        {/* Story Section */}
        <section id="story" className="py-16 md:py-24 bg-creamy-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-pottery-brown">قصتنا</h2>
            <div className="mt-4 mx-auto max-w-3xl text-lg text-stone-700 leading-relaxed">
              <p>
                من تراث الخليل بن أحمد الفراهيدي استوحينا الاسم، ومن شغف العُمانيين بالضيافة استلهمنا الطعم. «مشروب
                الخليل» يجمع أصالة الجحلة الفخارية مع ابتكار نكهةٍ تُنعش الموظف الكادح والسائح الفضولي على حدّ سواء.
              </p>
            </div>
          </div>
        </section>

        {/* Value Proposition Grid */}
        <section id="for-whom" className="py-16 md:py-24 bg-stone-100">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "الفنادق الفاخرة",
                  gain: "مشروب توقيع يميّز قائمة الضيافة",
                  why: "عبوة فخارية جذابة + إمكانية حفر شعار الفندق",
                },
                {
                  title: "المطاعم والمقاهي",
                  gain: "مشروب موسمي لرفع متوسط الفاتورة",
                  why: "شكل “إنستغرامي” يزيد المشاركات والتفاعل",
                },
                {
                  title: "منظِّمو الحفلات",
                  gain: "قطعة حوار (Conversation Piece) للضيوف",
                  why: "توصيل مبرد، تغليف جماعي سهل التقديم",
                },
                {
                  title: "الأفراد (Take‑Away)",
                  gain: "انتعاش فوري يوصل لباب البيت",
                  why: "طلب أونلاين سريع، دفع إلكتروني، توصيل مبرد",
                },
              ].map((item, index) => (
                <Card key={index} className="bg-white shadow-lg border-warm-gold/30">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-pottery-brown">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-warm-gold">ماذا يربح؟</h3>
                      <p className="text-stone-600">{item.gain}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-warm-gold">لماذا يختارنا؟</h3>
                      <p className="text-stone-600">{item.why}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Product Details Section */}
        <section id="details" className="py-16 md:py-24 bg-creamy-white">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Coffee className="h-12 w-12 text-pottery-brown" />
              <h3 className="mt-4 text-xl font-bold">النكهة</h3>
              <p className="mt-2 text-stone-600">قهوة باردة × باشن فروت</p>
            </div>
            <div className="flex flex-col items-center">
              <Package className="h-12 w-12 text-pottery-brown" />
              <h3 className="mt-4 text-xl font-bold">العبوة</h3>
              <p className="mt-2 text-stone-600">جحلة فخار تحافظ على البرودة {">"}4 ساعات</p>
            </div>
            <div className="flex flex-col items-center">
              <CheckCircle className="h-12 w-12 text-pottery-brown" />
              <h3 className="mt-4 text-xl font-bold">الأصالة</h3>
              <p className="mt-2 text-stone-600">صناعة محلية 100% بشعار «عُماني يسرّسح»</p>
            </div>
            <div className="flex flex-col items-center">
              <Wand2 className="h-12 w-12 text-pottery-brown" />
              <h3 className="mt-4 text-xl font-bold">التخصيص</h3>
              <p className="mt-2 text-stone-600">خيار إضافة شعار شركتك أو مناسبتك</p>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-16 md:py-24 bg-stone-100">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-pottery-brown">كيف نعمل؟</h2>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div className="flex flex-col items-center p-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-warm-gold text-white text-2xl font-bold mb-4">
                  1
                </div>
                <h3 className="text-xl font-semibold">اختر خطّة التوريد</h3>
                <p className="text-stone-600 mt-2">(يومي – أسبوعي – موسمي)</p>
              </div>
              <div className="flex flex-col items-center p-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-warm-gold text-white text-2xl font-bold mb-4">
                  2
                </div>
                <h3 className="text-xl font-semibold">نجهّز الطلب</h3>
                <p className="text-stone-600 mt-2">في مركز التبريد لدينا (لا مقرّ بيع مباشر)</p>
              </div>
              <div className="flex flex-col items-center p-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-warm-gold text-white text-2xl font-bold mb-4">
                  3
                </div>
                <h3 className="text-xl font-semibold">نشحنه مبردًا</h3>
                <p className="text-stone-600 mt-2">إلى موقعك في عُمان خلال 24 ساعة</p>
              </div>
              <div className="flex flex-col items-center p-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-warm-gold text-white text-2xl font-bold mb-4">
                  4
                </div>
                <h3 className="text-xl font-semibold">ندعمك تسويقيًا</h3>
                <p className="text-stone-600 mt-2">مواد جاهزة + تدريب تقديم (اختياري)</p>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section id="reviews" className="py-16 md:py-24 bg-creamy-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="bg-white border-0 shadow-lg">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <Avatar className="w-16 h-16 mb-4">
                    <AvatarImage src="/placeholder.svg?height=64&width=64" />
                    <AvatarFallback>FM</AvatarFallback>
                  </Avatar>
                  <p className="text-lg italic text-stone-700">
                    "ضيوف الفندق التقطوا صور الجحلة أكثر من أي طبق في البوفيه"
                  </p>
                  <footer className="mt-4 font-bold text-warm-gold">– فندق الموج *****</footer>
                </CardContent>
              </Card>
              <Card className="bg-white border-0 shadow-lg">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <Avatar className="w-16 h-16 mb-4">
                    <AvatarImage src="/placeholder.svg?height=64&width=64" />
                    <AvatarFallback>SM</AvatarFallback>
                  </Avatar>
                  <p className="text-lg italic text-stone-700">"ارتفع طلب المشروبات الباردة 35% بعد إضافة «الخليل»"</p>
                  <footer className="mt-4 font-bold text-warm-gold">– مقهى سوق مطرح</footer>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-pottery-brown text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">جرّب الطعم الذي يحكي قصة عُمانية أصيلة</h2>
            <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
              <Button
                size="lg"
                className="bg-cooling-turquoise hover:bg-cooling-turquoise/90 text-white font-bold text-lg px-8 py-6"
              >
                احجز زيارة تذوّق
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-warm-gold text-warm-gold hover:bg-warm-gold hover:text-white font-bold text-lg px-8 py-6 bg-transparent"
              >
                اطلب الآن
              </Button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-16 md:py-24 bg-creamy-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-pottery-brown mb-12">أسئلة شائعة</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg font-semibold text-right">
                  س١: هل يمكن شحن الجحلات خارج مسقط؟
                </AccordionTrigger>
                <AccordionContent className="text-base text-stone-600 text-right">
                  نعم، نوصل لجميع محافظات السلطنة في صناديق مبردة.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg font-semibold text-right">
                  س٢: هل توجد كمية طلب دنيا؟
                </AccordionTrigger>
                <AccordionContent className="text-base text-stone-600 text-right">
                  للفنادق والمطاعم: 50 جحلة. للأفراد: 4 جحلات.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-semibold text-right">
                  س٣: هل يمكن تغيير النكهة؟
                </AccordionTrigger>
                <AccordionContent className="text-base text-stone-600 text-right">
                  حاليًا نكهة واحدة مميزة لضمان الجودة، ونطوّر خيارات موسمية قريبًا.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 bg-stone-100">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-pottery-brown">تواصل معنا</h2>
                <p className="text-stone-700">جاهزون للإجابة على استفساراتك وتلقي طلباتك.</p>
                <div className="space-y-4">
                  <Link
                    href="https://wa.me/96892346010"
                    target="_blank"
                    className="flex items-center gap-3 text-lg hover:text-cooling-turquoise transition-colors"
                  >
                    <Phone className="h-6 w-6 text-warm-gold" />
                    <span>(+968) 9234 6010 (واتساب / اتصال)</span>
                  </Link>
                  <Link
                    href="https://instagram.com/thealkhalil_it"
                    target="_blank"
                    className="flex items-center gap-3 text-lg hover:text-cooling-turquoise transition-colors"
                  >
                    <Users className="h-6 w-6 text-warm-gold" />
                    <span>@thealkhalil_it</span>
                  </Link>
                </div>
              </div>
              <form className="space-y-4">
                <Input type="text" placeholder="الاسم" className="bg-white" />
                <Input type="email" placeholder="البريد الإلكتروني" className="bg-white" />
                <Input type="text" placeholder="نوع النشاط (فندق، مقهى، فردي...)" className="bg-white" />
                <Textarea placeholder="رسالتك" className="bg-white" rows={4} />
                <Button
                  type="submit"
                  className="w-full bg-cooling-turquoise hover:bg-cooling-turquoise/90 text-white font-bold"
                >
                  إرسال
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-pottery-brown text-creamy-white/80 py-6">
        <div className="container mx-auto px-4 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} مشروب الخليل. جميع الحقوق محفوظة.</p>
          <p className="mt-1">صُنع بحب في عُمان</p>
        </div>
      </footer>
    </div>
  )
}
