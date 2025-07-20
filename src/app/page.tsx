import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import CounterDemo from '../components/customs/CounterDemo';
import { ModeToggle } from '@/components/themes/theme-toggle';

export default function Home() {
  return (
    <>
      <div className="flex justify-end p-4 w-full">
        <ModeToggle />
      </div>
      <main className="flex min-h-screen flex-col items-center justify-between p-18">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-6xl font-bold mb-4 font-sans">Next.js Template</h1>
            <p className="text-lg text-muted-foreground font-sans">
              Built with Next.js 15, React 19, TypeScript, and Manrope Font
            </p>
          </div>

          {/* Font Showcase */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="font-sans">Manrope Font Showcase</CardTitle>
              <CardDescription className="font-sans">
                Demonstrating different font weights and styles
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-6xl font-extralight font-sans">Extra Light 200</p>
                <p className="text-5xl font-light font-sans">Light 300</p>
                <p className="text-4xl font-normal font-sans">Regular 400</p>
                <p className="text-3xl font-medium font-sans">Medium 500</p>
                <p className="text-2xl font-semibold font-sans">Semi Bold 600</p>
                <p className="text-xl font-bold font-sans">Bold 700</p>
                <p className="text-lg font-extrabold font-sans">Extra Bold 800</p>
              </div>
            </CardContent>
          </Card>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-sans">Next.js 15</CardTitle>
                <CardDescription className="font-sans">
                  Latest version with App Router
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-sans">React 19</CardTitle>
                <CardDescription className="font-sans">Cutting-edge React features</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-sans">TypeScript</CardTitle>
                <CardDescription className="font-sans">Type-safe development</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-sans">Tailwind CSS</CardTitle>
                <CardDescription className="font-sans">Utility-first styling</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-sans">shadcn/ui</CardTitle>
                <CardDescription className="font-sans">Beautiful UI components</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-sans">Vitest</CardTitle>
                <CardDescription className="font-sans">Fast unit testing</CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="font-sans">
              Get Started
            </Button>
            <Button variant="outline" size="lg" className="font-sans">
              View Documentation
            </Button>
          </div>
          <CounterDemo />

          <div>
            <h1 className='font-montserrat'>hello world</h1>
            <h1 className='font-open-sans'>hello world</h1>
            <h1 className='font-poppins'>hello world</h1>
            <h1 className='font-roboto'>hello world</h1>
            <h1 className='font-manrope'>hello world</h1>
            <h1 className='font-inter'>hello world</h1>
            <h1 className='font-lato'>hello world</h1>
            <h1 className='font-montserrat'>hello world</h1>
          </div>
        </div>
      </main>
    </>
  );
}
