const partners = [
  { name: 'Sequoia Capital', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Sequoia_Capital_logo.svg/1024px-Sequoia_Capital_logo.svg.png' },
  { name: 'NVIDIA', logo: 'https://upload.wikimedia.org/wikipedia/sco/2/21/Nvidia_logo.svg' },
  { name: 'OpenAI', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg' },
  { name: 'Google Cloud', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg' },
  { name: 'AWS', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' },
  { name: 'Ethereum Foundation', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Ethereum_logo_2014.svg' },
  { name: 'Anthropic', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Anthropic_logo.svg/1024px-Anthropic_logo.svg.png' },
  { name: 'Perplexity', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Perplexity_AI_logo.svg/1024px-Perplexity_AI_logo.svg.png' },
  { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
  { name: 'Meta', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg' },
  { name: 'ByteDance', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Bytedance_logo.svg' },
];

export default function Partners() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h3 className="text-center text-outline font-headline font-bold uppercase tracking-[0.3em] text-xs">
          Supported By Leaders In Innovation
        </h3>
      </div>
      
      <div className="relative flex">
        <div className="flex animate-marquee whitespace-nowrap items-center gap-12 md:gap-24 py-4">
          {/* First set of logos */}
          {partners.map((partner, i) => (
            <div key={`p1-${i}`} className="flex items-center justify-center min-w-[100px] md:min-w-[150px] h-10 md:h-12 grayscale opacity-40 hover:opacity-100 hover:grayscale-0 transition-all duration-500">
              <img 
                src={partner.logo} 
                alt={partner.name} 
                className="max-h-full max-w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {partners.map((partner, i) => (
            <div key={`p2-${i}`} className="flex items-center justify-center min-w-[100px] md:min-w-[150px] h-10 md:h-12 grayscale opacity-40 hover:opacity-100 hover:grayscale-0 transition-all duration-500">
              <img 
                src={partner.logo} 
                alt={partner.name} 
                className="max-h-full max-w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
