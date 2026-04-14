import { useState } from 'react';
import { MOCK_LISTINGS } from '@/constants';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { 
  PlusCircle, 
  LayoutDashboard, 
  List, 
  MessageSquare, 
  Settings, 
  TrendingUp, 
  Users, 
  Eye,
  Edit,
  Trash2,
  MoreVertical
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function LandlordDashboard() {
  const [listings, setListings] = useState(MOCK_LISTINGS);

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 space-y-2">
          <Button variant="secondary" className="w-full justify-start gap-3 h-12 rounded-xl">
            <LayoutDashboard className="h-5 w-5" />
            Tổng quan
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 h-12 rounded-xl">
            <List className="h-5 w-5" />
            Tin đăng của tôi
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 h-12 rounded-xl">
            <MessageSquare className="h-5 w-5" />
            Tin nhắn
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 h-12 rounded-xl">
            <Users className="h-5 w-5" />
            Khách hàng
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 h-12 rounded-xl">
            <Settings className="h-5 w-5" />
            Cài đặt
          </Button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 space-y-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold tracking-tight">Bảng điều khiển</h1>
            <Button className="gap-2 rounded-xl h-12 px-6">
              <PlusCircle className="h-5 w-5" />
              Đăng tin mới
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Tổng tin đăng", value: "12", icon: <List />, color: "bg-blue-500" },
              { label: "Lượt xem", value: "1.2k", icon: <Eye />, color: "bg-green-500" },
              { label: "Tin nhắn mới", value: "5", icon: <MessageSquare />, color: "bg-orange-500" },
              { label: "Tỷ lệ chuyển đổi", value: "8%", icon: <TrendingUp />, color: "bg-purple-500" },
            ].map((stat, i) => (
              <Card key={i} className="rounded-2xl overflow-hidden border-none shadow-sm bg-gray-50">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className={`p-3 rounded-xl text-white ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Listings Table */}
          <Card className="rounded-2xl border-none shadow-sm overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b">
              <CardTitle className="text-xl">Tin đăng gần đây</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b bg-gray-50/30">
                      <th className="p-4 font-semibold text-sm">Tin đăng</th>
                      <th className="p-4 font-semibold text-sm">Giá thuê</th>
                      <th className="p-4 font-semibold text-sm">Trạng thái</th>
                      <th className="p-4 font-semibold text-sm">Ngày đăng</th>
                      <th className="p-4 font-semibold text-sm text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {listings.map((listing) => (
                      <tr key={listing.id} className="border-b hover:bg-gray-50/50 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img 
                              src={listing.images[0]} 
                              className="h-12 w-12 rounded-lg object-cover" 
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <p className="font-medium line-clamp-1">{listing.title}</p>
                              <p className="text-xs text-muted-foreground">{listing.location}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-medium text-primary">
                          {formatPrice(listing.price)}
                        </td>
                        <td className="p-4">
                          <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                            Đang hiển thị
                          </Badge>
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">
                          12/04/2026
                        </td>
                        <td className="p-4 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="rounded-xl">
                              <DropdownMenuItem className="gap-2">
                                <Edit className="h-4 w-4" /> Sửa tin
                              </DropdownMenuItem>
                              <DropdownMenuItem className="gap-2 text-destructive">
                                <Trash2 className="h-4 w-4" /> Xóa tin
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
