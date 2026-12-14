import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
  url?: string;
  image?: string;
  type?: string;
}

const SEO = ({
  title = "Riya Tiwari | .NET Full Stack Developer | C#, ASP.NET Core, Angular",
  description = ".NET Full Stack Developer building scalable web and desktop applications with .NET MVC, ASP.NET Core, C#, Angular and SQL Server. Founder & CFO of Tiffin Wale.",
  keywords = "Riya Tiwari, .NET Developer, Full Stack Developer, C#, ASP.NET Core, .NET MVC, Angular, SQL Server, Azure, POS System, Ahmedabad",
  author = "Riya Tiwari",
  url = "https://riya-tiwarii-portfolio.vercel.app",
  image = "https://riya-tiwarii-portfolio.vercel.app/og/home.jpg",
  type = "website"
}: SEOProps) => {
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="language" content="en" />
      <meta name="revisit-after" content="7 days" />
      <meta name="rating" content="general" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Riya Tiwari | .NET Full Stack Developer" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#3b82f6" />
      <meta name="msapplication-TileColor" content="#3b82f6" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="apple-mobile-web-app-title" content="Riya Tiwari" />

      {/* Canonical URL */}
      <link rel="canonical" href={url} />

      {/* Favicon */}
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Riya Tiwari",
          "jobTitle": ".NET Full Stack Developer",
          "description": description,
          "url": url,
          "image": image,
          "sameAs": [
            "https://github.com/Riyatiwari",
            "https://www.linkedin.com/in/riya-tiwari-69bbb51b5"
          ],
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Ahmedabad",
            "addressRegion": "Gujarat",
            "addressCountry": "India"
          },
          "email": "riyatiwari7805@gmail.com",
          "telephone": "+91-7805901694",
          "knowsAbout": [
            ".NET",
            "ASP.NET Core",
            "C#",
            "Angular",
            "SQL Server",
            "Entity Framework",
            "Azure",
            "REST APIs"
          ]
        })}
      </script>

      {/* WebSite Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Riya Tiwari | .NET Full Stack Developer",
          "url": url,
          "description": description,
          "author": {
            "@type": "Person",
            "name": "Riya Tiwari"
          }
        })}
      </script>
    </Helmet>
  );
};

export default SEO;
