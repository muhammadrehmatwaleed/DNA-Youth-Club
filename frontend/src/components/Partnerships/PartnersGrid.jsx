import { motion } from 'framer-motion';

const PartnersGrid = () => {
  const partners = {
    'Academic Alliances': [
      { name: 'University of the Punjab', logo: '/images/logos/uop.png' },
      { name: 'GC University Faisalabad', logo: '/images/logos/gcuf.jpg' },
      { name: 'University of Karachi', logo: '/images/logos/uok.png' },
      { name: 'LUMS', logo: '/images/logos/lums.png' },
      { name: 'NUST', logo: '/images/logos/nust.png' },
      { name: 'COMSATS', logo: '/images/logos/comsat.jpg' },
      { name: 'Bahria University', logo: '/images/logos/bu.jpg' },
      { name: 'University of Agriculture', logo: '/images/logos/uog.png' },
      { name: 'UET Lahore', logo: '/images/logos/uet.png' },
      { name: 'Allama Iqbal Open University', logo: '/images/logos/aou.png' }
    ],
    'Corporate & Industry': [
      { name: 'HBL', logo: '/images/logos/hbl.png' },
      { name: 'Jazz', logo: '/images/logos/jazz.png' },
      { name: 'Telenor', logo: '/images/logos/telenor.png' },
      { name: 'Daraz', logo: '/images/logos/daraz.png' },
      { name: 'Foodpanda', logo: '/images/logos/foodpanda.png' },
      { name: 'Careem', logo: '/images/logos/careem.png' },
      { name: 'EFU Life', logo: '/images/logos/efulife.png' },
      { name: 'Nestlé', logo: '/images/logos/nestle.png' },
      { name: 'Unilever', logo: '/images/logos/uniliver.png' },
      { name: 'PepsiCo', logo: '/images/logos/pepsico.png' }
    ],
    'Technology & Incubation': [
      { name: 'Tech Valley Pakistan', logo: '/images/logos/techv.png' },
      { name: 'Devsinc', logo: '/images/logos/devsinc.png' },
      { name: '10Pearls', logo: '/images/logos/10pearls.png' },
      { name: 'Systems Limited', logo: '/images/logos/systems-limited.png' },
      { name: 'Confiz', logo: '/images/logos/confiz.png' },
      { name: 'Arbisoft', logo: '/images/logos/arbisoft.png' },
      { name: 'Tkxel', logo: '/images/logos/tkxel.png' },
      { name: 'Techlogix', logo: '/images/logos/techlogix.png' },
      { name: 'Avanza', logo: '/images/logos/avanza.png' },
      { name: 'Elixir', logo: '/images/logos/elixir.png' }
    ],
    'Media & Communications': [
      { name: 'Geo TV', logo: '/images/logos/geo-tv.png' },
      { name: 'ARY Digital', logo: '/images/logos/ary-digital.png' },
      { name: 'Hum TV', logo: '/images/logos/hum-tv.png' },
      { name: 'Dawn News', logo: '/images/logos/dawn-news.png' },
      { name: 'Express News', logo: '/images/logos/express-news.png' },
      { name: 'Samaa TV', logo: '/images/logos/samaa-tv.png' },
      { name: '92 News', logo: '/images/logos/92-news.png' },
      { name: 'Bol TV', logo: '/images/logos/bol-tv.png' },
      { name: 'Aaj News', logo: '/images/logos/aaj-news.png' },
      { name: 'Dunya News', logo: '/images/logos/dunya-news.png' }
    ]
  };

  return (
    <div className="space-y-16">
      {Object.entries(partners).map(([category, orgs], categoryIndex) => (
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6 pb-3 border-b border-emerald-500/20">
            <span className="w-8 h-8 rounded-xl bg-white text-emerald-950 font-black text-xs flex items-center justify-center shadow-md">
              0{categoryIndex + 1}
            </span>
            <h3 className="text-xl font-bold text-white">
              {category}
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {orgs.map((org, orgIndex) => (
              <motion.div
                key={org.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: orgIndex * 0.03 }}
                viewport={{ once: true }}
                className="p-5 rounded-2xl bg-[#01140e] border border-emerald-500/20 hover:border-emerald-400/50 transition-all duration-300 text-center flex flex-col items-center justify-center hover:-translate-y-1 group shadow-[0_10px_25px_rgba(0,0,0,0.3)]"
              >
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-3 p-2 overflow-hidden shadow-[0_0_15px_rgba(255,255,255,0.2)] group-hover:scale-105 transition-transform">
                  <img
                    src={org.logo}
                    alt={`${org.name} logo`}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentNode.innerHTML = `<span class="text-xs font-black text-emerald-950">${org.name.split(' ').map(w => w[0]).slice(0, 3).join('')}</span>`;
                    }}
                  />
                </div>
                <div className="font-bold text-white text-xs leading-tight line-clamp-2">{org.name}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default PartnersGrid;