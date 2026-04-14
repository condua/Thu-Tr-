import { Listing } from "@/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { MapPin, Maximize, Home } from "lucide-react";
import { Link } from "react-router-dom";

interface ListingCardProps {
  listing: Listing;
}

export default function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link to={`/listing/${listing.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={listing.images[0]}
            alt={listing.title}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <Badge className="absolute top-3 left-3 bg-white/90 text-primary hover:bg-white">
            {listing.type === 'room' ? 'Phòng trọ' : listing.type === 'apartment' ? 'Căn hộ' : 'Nhà nguyên căn'}
          </Badge>
        </div>
        <CardHeader className="p-4 pb-0">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
              {listing.title}
            </h3>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground text-sm">
            <MapPin className="h-3 w-3" />
            <span className="line-clamp-1">{listing.location}</span>
          </div>
        </CardHeader>
        <CardContent className="p-4 pt-2">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Maximize className="h-3 w-3" />
              <span>{listing.area} m²</span>
            </div>
            <div className="flex items-center gap-1">
              <Home className="h-3 w-3" />
              <span>{listing.type}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
          <span className="text-primary font-bold text-lg">
            {formatPrice(listing.price)}
            <span className="text-xs font-normal text-muted-foreground ml-1">/tháng</span>
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}
