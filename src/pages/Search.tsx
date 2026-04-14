import { useState } from 'react';
import { MOCK_LISTINGS } from '@/constants';
import ListingCard from '@/components/ListingCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search as SearchIcon, SlidersHorizontal, MapPin, X } from 'lucide-react';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from '@/components/ui/sheet';

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const filteredListings = MOCK_LISTINGS.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         listing.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType ? listing.type === selectedType : true;
    return matchesSearch && matchesType;
  });

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col gap-8">
        {/* Search Header */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight">Tìm kiếm nơi ở</h1>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Nhập khu vực, tên đường, hoặc tên tin đăng..." 
                className="pl-10 h-12 rounded-xl"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button className="h-12 px-6 rounded-xl">Tìm kiếm</Button>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Tất cả', value: null },
              { label: 'Phòng trọ', value: 'room' },
              { label: 'Căn hộ', value: 'apartment' },
              { label: 'Nhà nguyên căn', value: 'house' }
            ].map((type) => (
              <Badge 
                key={type.label}
                variant={selectedType === type.value ? 'default' : 'outline'}
                className="px-4 py-1.5 cursor-pointer text-sm font-medium transition-all"
                onClick={() => setSelectedType(type.value)}
              >
                {type.label}
              </Badge>
            ))}
          </div>

          <Sheet>
            <SheetTrigger>
              <Button variant="outline" className="gap-2 rounded-xl">
                <SlidersHorizontal className="h-4 w-4" />
                Bộ lọc nâng cao
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Bộ lọc nâng cao</SheetTitle>
              </SheetHeader>
              <div className="py-6 space-y-8">
                <div className="space-y-4">
                  <h3 className="font-bold">Khoảng giá (VNĐ)</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="Từ" type="number" />
                    <Input placeholder="Đến" type="number" />
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="font-bold">Diện tích (m²)</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="Từ" type="number" />
                    <Input placeholder="Đến" type="number" />
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="font-bold">Tiện ích</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {['Wifi', 'Máy lạnh', 'Chỗ để xe', 'Máy giặt', 'Tủ lạnh', 'Bảo vệ'].map(item => (
                      <div key={item} className="flex items-center gap-2">
                        <input type="checkbox" id={item} className="rounded border-gray-300" />
                        <label htmlFor={item} className="text-sm">{item}</label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex gap-4">
                <Button variant="outline" className="flex-1">Xóa lọc</Button>
                <Button className="flex-1">Áp dụng</Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground">
            Tìm thấy <span className="font-bold text-foreground">{filteredListings.length}</span> kết quả
          </p>
        </div>

        {/* Results Grid */}
        {filteredListings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center space-y-4">
            <div className="h-20 w-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
              <X className="h-10 w-10 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Không tìm thấy kết quả phù hợp</h3>
              <p className="text-muted-foreground">Hãy thử thay đổi từ khóa hoặc bộ lọc của bạn.</p>
            </div>
            <Button variant="outline" onClick={() => { setSearchQuery(''); setSelectedType(null); }}>
              Xóa tất cả bộ lọc
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
