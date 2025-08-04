import Image from "next/image"
import { MapPin, Clock, Phone, Mail, Heart, Award, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-amber-900 mb-4">About Cozy Corner Café</h1>
            <p className="text-lg text-amber-700 max-w-3xl mx-auto">
              More than just a coffee shop – we're your neighborhood gathering place, where every cup tells a story and
              every visit feels like coming home.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Cozy Corner Café Interior"
                width={600}
                height={500}
                className="rounded-2xl shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="font-playfair text-3xl font-bold text-amber-900">Our Story</h2>
              <p className="text-amber-700 leading-relaxed">
                Founded in 2020 by coffee enthusiasts Maria and James, Cozy Corner Café began as a dream to create a
                warm, welcoming space where the community could gather, connect, and enjoy exceptional coffee.
              </p>
              <p className="text-amber-700 leading-relaxed">
                What started as a small neighborhood coffee shop has grown into a beloved local institution, known for
                our commitment to quality, sustainability, and creating meaningful connections one cup at a time.
              </p>
              <p className="text-amber-700 leading-relaxed">
                We source our beans directly from sustainable farms, work with local bakers for our pastries, and
                believe that great coffee should be accessible to everyone in our community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-amber-900 mb-4">What We Stand For</h2>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto">
              Our values guide everything we do, from sourcing to service
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-amber-200">
              <CardContent className="p-8">
                <Heart className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                <h3 className="font-playfair text-xl font-bold text-amber-900 mb-3">Community First</h3>
                <p className="text-amber-700">
                  We're more than a business – we're part of the neighborhood fabric, supporting local causes and
                  bringing people together.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-amber-200">
              <CardContent className="p-8">
                <Award className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                <h3 className="font-playfair text-xl font-bold text-amber-900 mb-3">Quality Excellence</h3>
                <p className="text-amber-700">
                  From bean selection to brewing technique, we never compromise on quality. Every cup is crafted with
                  care and expertise.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-amber-200">
              <CardContent className="p-8">
                <Users className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                <h3 className="font-playfair text-xl font-bold text-amber-900 mb-3">Sustainable Practices</h3>
                <p className="text-amber-700">
                  We're committed to environmental responsibility through ethical sourcing, minimal waste, and
                  eco-friendly practices.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-amber-900 mb-4">Visit Us</h2>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto">
              We're conveniently located in the heart of downtown, ready to welcome you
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
        </div>
      </section>
    </div>
  )
}
