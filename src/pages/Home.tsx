import { MOCK_LISTINGS } from "@/constants";
import ListingCard from "@/components/ListingCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Home as HomeIcon, Building2, Warehouse } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 pb-20">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/hero/1920/1080?blur=2"
            alt="Hero"
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="container relative z-10 px-4 text-center text-white space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Tìm nơi ở ưng ý nhất cùng <span className="text-primary-foreground underline decoration-primary underline-offset-8">TrọXinh</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
              Hàng ngàn phòng trọ, căn hộ và nhà nguyên căn đang chờ đón bạn.
            </p>
          </div>

          <div className="max-w-3xl mx-auto bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 gap-2 border-b md:border-b-0 md:border-r border-gray-100">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Khu vực, quận huyện..." 
                className="border-0 focus-visible:ring-0 text-gray-900 placeholder:text-gray-400"
              />
            </div>
            <div className="flex-1 flex items-center px-4 gap-2">
              <HomeIcon className="h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Loại hình nhà ở" 
                className="border-0 focus-visible:ring-0 text-gray-900 placeholder:text-gray-400"
              />
            </div>
            <Button size="lg" className="rounded-xl px-8">
              <Search className="h-4 w-4 mr-2" />
              Tìm kiếm
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-8">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold tracking-tight">Khám phá theo loại hình</h2>
            <p className="text-muted-foreground">Lựa chọn phù hợp nhất với nhu cầu của bạn</p>
          </div>
          <Tabs defaultValue="all" className="w-full md:w-auto">
            <TabsList className="grid grid-cols-4 w-full">
              <TabsTrigger value="all">Tất cả</TabsTrigger>
              <TabsTrigger value="room">Phòng trọ</TabsTrigger>
              <TabsTrigger value="apartment">Căn hộ</TabsTrigger>
              <TabsTrigger value="house">Nhà</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_LISTINGS.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
        
        <div className="mt-12 flex justify-center">
          <Button variant="outline" size="lg" className="rounded-full px-8">
            Xem tất cả tin đăng
          </Button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-primary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">Tại sao chọn TrọXinh?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Chúng tôi mang đến giải pháp tìm kiếm nhà ở minh bạch, nhanh chóng và an toàn.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Search className="h-8 w-8 text-primary" />,
                title: "Tìm kiếm dễ dàng",
                desc: "Bộ lọc thông minh giúp bạn tìm được nơi ở ưng ý chỉ trong vài phút."
              },
              {
                icon: <Building2 className="h-8 w-8 text-primary" />,
                title: "Tin đăng xác thực",
                desc: "Mọi tin đăng đều được kiểm duyệt kỹ lưỡng để đảm bảo thông tin chính xác."
              },
              {
                icon: <Warehouse className="h-8 w-8 text-primary" />,
                title: "Kết nối trực tiếp",
                desc: "Liên hệ trực tiếp với chủ nhà mà không qua bất kỳ trung gian nào."
              }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border space-y-4 hover:shadow-md transition-shadow">
                <div className="p-3 bg-primary/10 w-fit rounded-xl">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Landlord CTA */}
      <section className="container mx-auto px-4">
        <div className="bg-primary rounded-3xl p-8 md:p-16 text-primary-foreground flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
          <div className="space-y-6 relative z-10 max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Bạn có phòng cho thuê?
            </h2>
            <p className="text-primary-foreground/80 text-lg">
              Đăng tin ngay hôm nay để tiếp cận hàng ngàn người đang tìm kiếm nơi ở mới mỗi ngày.
            </p>
            <Button size="lg" variant="secondary" className="rounded-full px-8 font-bold">
              Đăng tin miễn phí
            </Button>
          </div>
          <div className="relative h-64 w-full md:w-1/2 flex items-center justify-center">
            <div className="absolute inset-0 bg-white/10 rounded-full blur-3xl" />
            <HomeIcon className="h-48 w-48 text-white/20" />
          </div>
        </div>
      </section>
    </div>
  );
}
