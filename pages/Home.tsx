import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X, Sparkles, MapPin, Snowflake } from 'lucide-react';
import { LANTERN_PARADE } from '../constants';
import lanternParadeImage from '../src/assets/images/lantern-parade.jpg';
import historyCardImage from '../src/assets/images/driver-gravestone.jpg';
import ecologyCardImage from '../src/assets/images/ecology-bluebells.jpg';
import geologyCardImage from '../src/assets/images/guiseley-gap-formation.jpg';
import locationCardImage from '../src/assets/images/find-us-map.png';
import storiesCardImage from '../src/assets/images/snow-sledging.gif';
import { useDownload } from '../hooks/useDownload';
import DownloadDialog from '../components/DownloadDialog';
import heroImage from '../src/assets/images/PPHeroV3.jpg';
import celebrationTreeImage from '/images/celebration-tree.jpg';


const Home: React.FC = () => {
  const [showDonateDialog, setShowDonateDialog] = useState(false);
  const [showJoinFriendsDialog, setShowJoinFriendsDialog] = useState(false);
  const { downloadState, initiateDownload, closeDialog } = useDownload();

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const paradeUpcoming = new Date(LANTERN_PARADE.date) >= today;
  const paradeHighlights = LANTERN_PARADE.programme.filter(p => p.time && ['3:45 pm', '4:00 pm', '4:30 pm'].includes(p.time));

  return (
    <div className="space-y-24 pb-24">
      {/* Donate Coming Soon Dialog */}
      {showDonateDialog && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowDonateDialog(false)}>
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold text-stone-900">Donate</h3>
              <button onClick={() => setShowDonateDialog(false)} className="text-stone-400 hover:text-stone-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <p className="text-stone-600 mb-8 leading-relaxed">
              Our donation system will be available soon. Check back later to support the park.
            </p>
            <button
              onClick={() => setShowDonateDialog(false)}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 rounded-full font-bold transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Join the Friends Coming Soon Dialog */}
      {showJoinFriendsDialog && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowJoinFriendsDialog(false)}>
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold text-stone-900">Join the Friends</h3>
              <button onClick={() => setShowJoinFriendsDialog(false)} className="text-stone-400 hover:text-stone-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <p className="text-stone-600 mb-8 leading-relaxed">
              Our membership system will be available soon. Check back later to join the Friends of Parkinson's Park.
            </p>
            <button
              onClick={() => setShowJoinFriendsDialog(false)}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 rounded-full font-bold transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {/* Hero Section */}
      <section className="relative h-[456px] md:h-[528px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Parkinson's Park Landscape"
            className="w-full h-full object-cover object-[center_62.5%] brightness-[0.75] saturate-125 contrast-105"
          />
          {/* Gradient overlay for text contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/50 via-stone-950/30 to-stone-950/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 [text-shadow:0_2px_16px_rgba(0,0,0,0.6)]">
              Parkinson's Park <span className="text-emerald-300">Guiseley</span>
            </h1>
            <p className="text-xl md:text-2xl text-white mb-8 font-light leading-relaxed [text-shadow:0_1px_10px_rgba(0,0,0,0.7)]">
              A treasured Landscape Park for everyone to enjoy wildlife, woodland walks, and the peaceful beauty of the Yorkshire countryside.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/events" className="bg-emerald-600 hover:bg-emerald-500 px-8 py-4 rounded-full font-bold text-lg text-center transition-all flex items-center justify-center space-x-2 shadow-lg">
                <span>Explore Events</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/volunteer" className="bg-white/15 hover:bg-white/25 backdrop-blur-md border-2 border-white/70 px-8 py-4 rounded-full font-bold text-lg text-center transition-all shadow-lg">
                Support the Park
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lantern Parade highlight (hidden once the parade has passed) */}
      {paradeUpcoming && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
          <div className="bg-white rounded-3xl border border-stone-100 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-5">
            <div className="md:col-span-2 relative min-h-[14rem]">
              <img src={lanternParadeImage} alt="Lanterns at a previous Parkinson's Park Lantern Parade" className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="md:col-span-3 p-8 md:p-10">
              <div className="text-red-700 text-xs font-black tracking-widest uppercase flex items-center gap-2 mb-3">
                <Snowflake className="w-4 h-4" /> Festive Event · Coming Up
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-red-700 leading-tight">Christmas Lantern Parade</h2>
              <p className="text-xl font-bold text-orange-600 mt-1 mb-4">{LANTERN_PARADE.dateLabel}</p>
              <p className="text-stone-600 leading-relaxed mb-6">
                Bring a lantern and join us as we parade from the park down to Guiseley Cross for carols with the band and children's choir.
              </p>
              <div className="flex flex-wrap gap-3 mb-6">
                {paradeHighlights.map(p => (
                  <div key={p.time} className="bg-orange-50 border border-orange-100 rounded-2xl px-4 py-2">
                    <div className="text-xs font-black uppercase tracking-wider text-orange-600">{p.time}</div>
                    <div className="text-sm text-stone-700">{p.item}</div>
                  </div>
                ))}
              </div>
              <Link to="/events#lantern-parade" className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 rounded-full font-bold transition-all shadow-md">
                Full programme &amp; route info <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Feature Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Explore the Park</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">Gifted to the people of Guiseley in 1936, Parkinson's Park is a living landscape with a remarkable story. Discover its history, wildlife, geology — and become part of its future.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 xl:gap-6">
          {[
            { title: 'Deep History', tag: 'Heritage', description: 'A thousand years of stories, from Viking settlers to the Victorian philanthropists who gifted this park.', link: '/history', image: historyCardImage },
            { title: 'Rich Ecology', tag: 'Nature', description: 'Eight wild habitats from ancient woodland to bog garden, alive with birds, wildflowers, and fungi.', link: '/ecology', image: ecologyCardImage },
            { title: 'Ancient Geology', tag: 'Geology', description: '300 million years of earth history shaped by tropical seas, glaciers, and the Guiseley Gap.', link: '/geology', image: geologyCardImage },
            { title: 'Find Us', tag: 'Visit', description: 'Free to visit year-round in the heart of Guiseley — maps, directions, and parking all here.', link: '/location', image: locationCardImage },
            { title: 'Your Stories', tag: 'Community', description: 'Share your memories and photographs from Parkinson\'s Park with the community.', link: '/your-stories', image: storiesCardImage },
          ].map((card) => (
            <Link key={card.link} to={card.link} className="group block">
              <div className="overflow-hidden rounded-2xl aspect-[4/3] mb-4 border border-stone-300">
                <img src={card.image} alt={card.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-1.5">{card.tag}</div>
              <h3 className="text-base font-bold text-stone-900 group-hover:text-emerald-700 transition-colors flex items-center gap-1.5">
                {card.title} <ArrowRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              </h3>
              <p className="text-stone-500 text-sm mt-1.5 leading-relaxed">{card.description}</p>
            </Link>
          ))}
        </div>

      </section>

      {/* Celebration Tree Section */}
      <section id="celebration-tree" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src={celebrationTreeImage}
              alt="The Celebration Tree decorated for Christmas"
              className="rounded-3xl shadow-xl w-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold text-emerald-800 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Community Tradition
            </div>
          </div>
          <div className="space-y-6">
            <div className="inline-block bg-emerald-50 px-4 py-2 rounded-full text-emerald-800 text-sm font-bold uppercase tracking-wider">
              Park Feature
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900">The Celebration Tree</h2>
            <p className="text-lg text-stone-600 leading-relaxed">
              A beloved community tradition, our Celebration Tree marks the seasons and special occasions throughout the year.
              Visitors will find this special tree adorned with decorations that change with the calendar.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { season: 'Easter', decoration: 'Spring flowers & eggs' },
                { season: 'Remembrance', decoration: 'Poppies & tributes' },
                { season: 'Christmas', decoration: 'Festive ornaments & lights' },
                { season: 'Special Events', decoration: 'Community celebrations' }
              ].map((item, i) => (
                <div key={i} className="bg-stone-50 p-4 rounded-2xl border border-stone-100">
                  <div className="font-bold text-stone-900">{item.season}</div>
                  <div className="text-sm text-stone-500">{item.decoration}</div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-stone-600">
                <MapPin className="w-5 h-5 text-emerald-600" />
                <span className="text-sm">Flat area near the bridle way path</span>
              </div>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 text-emerald-700 font-bold hover:underline"
            >
              See upcoming seasonal events <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>


      <DownloadDialog
        isOpen={downloadState.isOpen}
        onClose={closeDialog}
        fileName={downloadState.fileName}
        fileUrl={downloadState.fileUrl}
      />
    </div>
  );
};

export default Home;