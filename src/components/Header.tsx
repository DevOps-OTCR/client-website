import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import otcrLogo from "@/assets/otcr-logo.webp";

type NavItem = {
  name: string;
  href: string;
  external?: boolean;
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation: NavItem[] = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Past Projects", href: "/projects" },
    { name: "Sponsors", href: "/sponsors" },
    { name: "Recruitment", href: "https://recruit.otcr-consulting.com/", external: true },
  ];

  const isActive = (item: NavItem) => !item.external && location.pathname === item.href;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      {/* Wide screens: spread the header to 9% side margins (matches the Home hero) */}
      <div className="container mx-auto px-4 lg:px-8 min-[1630px]:max-w-none min-[1630px]:px-[9vw]">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src={otcrLogo} 
              alt="OTCR Logo" 
              className="h-10 w-auto object-contain !border-0"
              style={{ border: 'none !important', outline: 'none' }}
              onError={(e) => {
                console.error('Logo failed to load:', e);
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => {
              const linkClasses = `text-sm font-medium transition-colors duration-300 ${
                isActive(item)
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`;

              return item.external ? (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClasses}
                >
                  {item.name}
                </a>
              ) : (
                <Link key={item.name} to={item.href} className={linkClasses}>
                  {item.name}
                </Link>
              );
            })}
            <Button variant="hero" size="sm" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => {
                const linkClasses = `text-sm font-medium transition-colors duration-300 ${
                  isActive(item)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`;

                if (item.external) {
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClasses}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={linkClasses}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <Button variant="hero" size="sm" asChild className="w-fit">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
