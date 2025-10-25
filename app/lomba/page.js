
import Link from 'next/link';
import Image from 'next/image';
import { lombaList } from '../../lib/lombas';

const LombaListPage = () => {
  return (
    <div className="bg-[#0b2e1a] text-stone-100 min-h-screen">
      <section className="py-20 bg-gradient-to-b from-[#0b2e1a] via-[#124426] to-[#0e2417]">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center mb-14 bg-gradient-to-r from-lime-300 to-amber-300 bg-clip-text text-transparent animate-fadeIn">
            Daftar Lomba Arvolution 2025
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {lombaList.map((item, i) => (
              <Link href={`/lomba/${item.slug}`} key={i}>
                <div className="relative overflow-hidden rounded-2xl group h-64">
                  <Image
                    src={item.heroImage || "/DSC08424.jpg"}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="relative z-10 flex flex-col justify-end h-full p-6">
                    <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                    <p className="text-gray-300 mt-2 text-sm">{item.description.substring(0, 100)}...</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LombaListPage;
