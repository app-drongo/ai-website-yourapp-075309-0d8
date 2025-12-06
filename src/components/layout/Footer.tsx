'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'YourApp',
  tagline: 'Streamline your workflow with intelligent automation and seamless team collaboration',
  companyLinks: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],
  legalLinks: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
  socialLinks: [
    { platform: 'Twitter', href: 'https://twitter.com/yourapp', icon: 'twitter' },
    { platform: 'GitHub', href: 'https://github.com/yourapp', icon: 'github' },
  ],
  copyright: '© 2024 YourApp. All rights reserved.',
  ctaText: 'Get Started Free',
  ctaHref: '/signup',
  showCta: true,
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  const getSocialIcon = (iconType: string) => {
    switch (iconType) {
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return <Twitter className="h-5 w-5" />;
    }
  };

  return (
    <section id="footer" className="bg-background text-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Brand Section */}
            <div className="lg:col-span-6">
              <div className="max-w-md">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  <span data-editable="companyName">{config.companyName}</span>
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
                {config.showCta && (
                  <Button
                    onClick={() => handleNavigation(config.ctaHref)}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    data-editable-href="ctaHref"
                    data-href={config.ctaHref}
                  >
                    <span data-editable="ctaText">{config.ctaText}</span>
                  </Button>
                )}
              </div>
            </div>

            {/* Links Section */}
            <div className="lg:col-span-6">
              <div className="grid gap-8 sm:grid-cols-3">
                {/* Company Links */}
                <div>
                  <h4 className="font-semibold text-foreground mb-4">Company</h4>
                  <ul className="space-y-3">
                    {config.companyLinks.map((link, idx) => (
                      <li key={idx}>
                        <button
                          onClick={() => handleNavigation(link.href)}
                          className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                          data-editable-href={`companyLinks[${idx}].href`}
                          data-href={link.href}
                        >
                          <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Legal Links */}
                <div>
                  <h4 className="font-semibold text-foreground mb-4">Legal</h4>
                  <ul className="space-y-3">
                    {config.legalLinks.map((link, idx) => (
                      <li key={idx}>
                        <button
                          onClick={() => handleNavigation(link.href)}
                          className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                          data-editable-href={`legalLinks[${idx}].href`}
                          data-href={link.href}
                        >
                          <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Social Links */}
                <div>
                  <h4 className="font-semibold text-foreground mb-4">Connect</h4>
                  <div className="flex space-x-3">
                    {config.socialLinks.map((social, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleNavigation(social.href)}
                        className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
                        aria-label={social.platform}
                        data-editable-href={`socialLinks[${idx}].href`}
                        data-href={social.href}
                      >
                        {getSocialIcon(social.icon)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <Separator className="bg-border" />
        <div className="py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyright">{config.copyright}</span>
            </p>
            <div className="flex items-center space-x-4">
              <p className="text-xs text-muted-foreground">Built with modern technology</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
