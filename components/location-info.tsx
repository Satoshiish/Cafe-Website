import { MapPin, Clock, Phone, Mail } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function LocationInfo() {
  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-amber-900 mb-4">Visit Us Today</h2>
        <p className="text-lg text-amber-700 max-w-2xl mx-auto">
          We're located in the heart of downtown, ready to serve you the perfect cup
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="border-amber-200">
          <CardContent className="p-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-amber-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-amber-900 mb-1">Address</h3>
                  <p className="text-amber-700">
                    123 Coffee Street
                    <br />
                    Downtown District
                    <br />
                    City, State 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="h-6 w-6 text-amber-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-amber-900 mb-1">Hours</h3>
                  <div className="text-amber-700 space-y-1">
                    <p>Monday - Friday: 6:00 AM - 8:00 PM</p>
                    <p>Saturday: 7:00 AM - 9:00 PM</p>
                    <p>Sunday: 7:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="h-6 w-6 text-amber-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-amber-900 mb-1">Phone</h3>
                  <p className="text-amber-700">(555) 123-CAFE</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="h-6 w-6 text-amber-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-amber-900 mb-1">Email</h3>
                  <p className="text-amber-700">hello@cozycornercafe.com</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-200">
          <CardContent className="p-0">
            <div className="w-full h-80 bg-amber-100 rounded-lg flex items-center justify-center">
              <div className="text-center text-amber-600">
                <MapPin className="h-12 w-12 mx-auto mb-4" />
                <p className="text-lg font-semibold">Interactive Map</p>
                <p className="text-sm">Google Maps integration would go here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
