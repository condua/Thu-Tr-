import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import ListingDetails from './pages/ListingDetails';
import SearchPage from './pages/Search';
import LandlordDashboard from './pages/LandlordDashboard';
import LoginPage from './pages/Login';
import { AuthProvider } from './AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/listing/:id" element={<ListingDetails />} />
              <Route path="/dashboard" element={<LandlordDashboard />} />
              <Route path="/profile" element={<LoginPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/messages" element={<div className="container mx-auto p-8">Tin nhắn (Đang phát triển)</div>} />
            </Routes>
          </main>
          <footer className="border-t py-12 bg-gray-50">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">TX</span>
                  </div>
                  <span className="text-xl font-bold tracking-tight text-primary">TrọXinh</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Nền tảng tìm kiếm và cho thuê phòng trọ hàng đầu Việt Nam.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-4">Về TrọXinh</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Giới thiệu</li>
                  <li>Quy chế hoạt động</li>
                  <li>Chính sách bảo mật</li>
                  <li>Liên hệ</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Hỗ trợ khách hàng</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Câu hỏi thường gặp</li>
                  <li>Hướng dẫn đăng tin</li>
                  <li>Báo cáo vi phạm</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Kết nối với chúng tôi</h4>
                <div className="flex gap-4">
                  <div className="h-10 w-10 bg-white border rounded-full flex items-center justify-center hover:text-primary cursor-pointer transition-colors">FB</div>
                  <div className="h-10 w-10 bg-white border rounded-full flex items-center justify-center hover:text-primary cursor-pointer transition-colors">IG</div>
                  <div className="h-10 w-10 bg-white border rounded-full flex items-center justify-center hover:text-primary cursor-pointer transition-colors">YT</div>
                </div>
              </div>
            </div>
            <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
              © 2026 TrọXinh. All rights reserved.
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}


