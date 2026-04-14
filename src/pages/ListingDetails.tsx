import { useParams, Link } from 'react-router-dom';
import { MOCK_LISTINGS } from '@/constants';
import { Button, buttonVariants } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { MapPin, Maximize, Phone, MessageSquare, Share2, Heart, ChevronLeft, Check } from 'lucide-react';

export default function ListingDetails() {
  const { id } = useParams();
  const listing = MOCK_LISTINGS.find(l => l.id === id);

  if (!listing) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Không tìm thấy tin đăng</h2>
        <Link to="/" className={cn(buttonVariants(), "mt-4")}>
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "mb-6 -ml-2")}>
        <ChevronLeft className="h-4 w-4 mr-2" />
        Quay lại danh sách
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Images and Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Image Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-3xl overflow-hidden shadow-sm">
            <div className="md:col-span-2 aspect-video">
              <img 
                src={listing.images[0]} 
                alt={listing.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {listing.images.slice(1).map((img, i) => (
              <div key={i} className="aspect-video">
                <img 
                  src={img} 
                  alt={`${listing.title} ${i + 2}`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>

          {/* Title and Basic Info */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="px-3 py-1">
                {listing.type === 'room' ? 'Phòng trọ' : listing.type === 'apartment' ? 'Căn hộ' : 'Nhà nguyên căn'}
              </Badge>
              <Badge variant="outline" className="px-3 py-1">Đã kiểm duyệt</Badge>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{listing.title}</h1>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{listing.address}</span>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-4 p-6 bg-gray-50 rounded-2xl border">
            <div className="text-center space-y-1">
              <p className="text-sm text-muted-foreground">Mức giá</p>
              <p className="font-bold text-primary text-lg">{formatPrice(listing.price)}/tháng</p>
            </div>
            <div className="text-center space-y-1 border-x">
              <p className="text-sm text-muted-foreground">Diện tích</p>
              <p className="font-bold text-lg">{listing.area} m²</p>
            </div>
            <div className="text-center space-y-1">
              <p className="text-sm text-muted-foreground">Loại hình</p>
              <p className="font-bold text-lg">{listing.type === 'room' ? 'Phòng trọ' : 'Nhà ở'}</p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Thông tin mô tả</h2>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
              {listing.description}
            </p>
          </div>

          {/* Amenities */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Tiện ích</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {listing.amenities.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-muted-foreground">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Vị trí trên bản đồ</h2>
            <div className="h-[300px] bg-gray-200 rounded-2xl flex items-center justify-center text-muted-foreground">
              <div className="text-center space-y-2">
                <MapPin className="h-8 w-8 mx-auto opacity-50" />
                <p>Bản đồ khu vực {listing.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact and Actions */}
        <div className="space-y-6">
          <Card className="sticky top-24 rounded-3xl overflow-hidden border-2 border-primary/10">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                  L
                </div>
                <div>
                  <p className="font-bold text-lg">Chủ nhà</p>
                  <p className="text-sm text-muted-foreground">Hoạt động 5 phút trước</p>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full h-12 rounded-xl text-lg font-bold gap-2">
                  <Phone className="h-5 w-5" />
                  {listing.contactPhone}
                </Button>
                <Button variant="outline" className="w-full h-12 rounded-xl text-lg font-bold gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Nhắn tin trực tiếp
                </Button>
              </div>

              <div className="flex gap-4 pt-4 border-t">
                <Button variant="ghost" className="flex-1 gap-2">
                  <Heart className="h-4 w-4" />
                  Lưu tin
                </Button>
                <Button variant="ghost" className="flex-1 gap-2">
                  <Share2 className="h-4 w-4" />
                  Chia sẻ
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="p-6 bg-yellow-50 rounded-2xl border border-yellow-100 space-y-2">
            <p className="text-sm font-bold text-yellow-800">Lưu ý an toàn:</p>
            <p className="text-xs text-yellow-700 leading-relaxed">
              Không đặt cọc hoặc chuyển khoản trước khi xem nhà trực tiếp. Hãy đi cùng người thân hoặc bạn bè khi xem nhà.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
