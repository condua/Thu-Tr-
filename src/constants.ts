import { Listing } from './types';

export const MOCK_LISTINGS: Listing[] = [
  {
    id: '1',
    title: 'Phòng trọ cao cấp Quận 1, đầy đủ tiện nghi',
    description: 'Phòng trọ mới xây, có thang máy, bảo vệ 24/7. Gần chợ Tân Định, công viên Lê Văn Tám.',
    price: 5500000,
    location: 'Quận 1, TP.HCM',
    address: '123 Võ Thị Sáu, Phường Tân Định',
    type: 'room',
    images: [
      'https://picsum.photos/seed/room1/800/600',
      'https://picsum.photos/seed/room1b/800/600'
    ],
    amenities: ['Wifi', 'Máy lạnh', 'Tủ lạnh', 'Máy giặt', 'Chỗ để xe'],
    landlordId: 'landlord1',
    createdAt: Date.now(),
    area: 25,
    contactPhone: '0901234567'
  },
  {
    id: '2',
    title: 'Căn hộ dịch vụ Quận 7, view sông cực đẹp',
    description: 'Căn hộ đầy đủ nội thất, chỉ việc xách vali vào ở. Khu dân cư an ninh, yên tĩnh.',
    price: 8000000,
    location: 'Quận 7, TP.HCM',
    address: '456 Nguyễn Lương Bằng, Phường Tân Phú',
    type: 'apartment',
    images: [
      'https://picsum.photos/seed/apt1/800/600',
      'https://picsum.photos/seed/apt1b/800/600'
    ],
    amenities: ['Wifi', 'Máy lạnh', 'Hồ bơi', 'Gym', 'Bảo vệ'],
    landlordId: 'landlord2',
    createdAt: Date.now() - 86400000,
    area: 45,
    contactPhone: '0907654321'
  },
  {
    id: '3',
    title: 'Nhà nguyên căn Bình Thạnh, hẻm xe hơi',
    description: 'Nhà 1 trệt 1 lầu, 2 phòng ngủ, 2 WC. Thích hợp cho gia đình hoặc nhóm bạn.',
    price: 12000000,
    location: 'Bình Thạnh, TP.HCM',
    address: '789 Phan Xích Long, Phường 2',
    type: 'house',
    images: [
      'https://picsum.photos/seed/house1/800/600',
      'https://picsum.photos/seed/house1b/800/600'
    ],
    amenities: ['Sân vườn', 'Chỗ để xe hơi', 'Ban công'],
    landlordId: 'landlord3',
    createdAt: Date.now() - 172800000,
    area: 60,
    contactPhone: '0908889999'
  }
];
