import React, { useState } from 'react';
import { Upload, Flame, Eye, Music, Feather, Palette, Type, ImageIcon, MessageCircle, Sparkles } from 'lucide-react';

export default function AlmaBravaBrandManual() {
  const [logos, setLogos] = useState({
    principal: null,
    monocromatico: null,
    reducido: null
  });
  const [activeSection, setActiveSection] = useState('portada');

  const handleImageUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogos(prev => ({ ...prev, [type]: event.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const sections = [
    { id: 'portada', name: 'Portada', icon: Flame },
    { id: 'historia', name: 'Historia', icon: Feather },
    { id: 'simbolo', name: 'Símbolo', icon: Eye },
    { id: 'elementos', name: 'Elementos Sagrados', icon: Music },
    { id: 'colores', name: 'Paleta Cromática', icon: Palette },
    { id: 'tipografia', name: 'Tipografía', icon: Type },
    { id: 'aplicaciones', name: 'Aplicaciones', icon: ImageIcon },
    { id: 'tono', name: 'Tono de Voz', icon: MessageCircle },
    { id: 'usos', name: 'Usos Sugeridos', icon: Sparkles }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-red-950 to-black text-white">
      <nav className="fixed top-0 left-0 h-full w-64 bg-black/80 backdrop-blur-sm border-r border-red-900/30 overflow-y-auto z-50">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500 mb-8">
            Alma Brava
          </h2>
          <div className="space-y-2">
            {sections.map(section => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeSection === section.id
                      ? 'bg-gradient-to-r from-red-600 to-red-800 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-red-900/20'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">{section.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="ml-64 p-12">
        <div className="max-w-5xl mx-auto">
          
          {activeSection === 'portada' && (
            <div className="space-y-12">
              <div className="text-center space-y-6 py-20">
                <Flame className="w-20 h-20 text-red-500 animate-pulse mx-auto mb-6" />
                <h1 className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-500 to-red-500">
                  Alma Brava
                </h1>
                <div className="h-1 w-48 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto"></div>
                <h2 className="text-2xl font-light text-yellow-400 italic">
                  Manual Conceptual y de Identidad Visual
                </h2>
                <p className="text-xl text-red-300 mt-8 font-light tracking-wide">
                  Del fuego nace la cumbia
                </p>
                
                <div className="mt-16 p-8 bg-black/40 backdrop-blur-sm rounded-2xl border border-red-900/30">
                  <h3 className="text-xl font-semibold mb-6 text-yellow-400">Cargar Logo Principal</h3>
                  <label className="flex flex-col items-center gap-4 cursor-pointer group">
                    {logos.principal ? (
                      <img src={logos.principal} alt="Logo Principal" className="max-h-64 rounded-lg shadow-2xl shadow-red-500/50" />
                    ) : (
                      <div className="w-full h-64 border-2 border-dashed border-red-700 rounded-lg flex flex-col items-center justify-center gap-4 group-hover:border-red-500 transition-colors">
                        <Upload className="w-12 h-12 text-red-500" />
                        <span className="text-gray-400">Click para subir logo</span>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, 'principal')}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'historia' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <Feather className="w-10 h-10 text-yellow-500" />
                <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">
                  Historia y Esencia
                </h2>
              </div>
              
              <div className="bg-gradient-to-br from-red-950/40 to-black/40 backdrop-blur-sm p-10 rounded-2xl border border-red-900/30 space-y-6">
                <p className="text-lg leading-relaxed text-gray-200">
                  En las cenizas de una traición, donde el dolor podría haberla consumido, 
                  nació Alma Brava. No como víctima, sino como guerrera. No con lágrimas, sino con ritmo.
                </p>
                
                <p className="text-lg leading-relaxed text-gray-200">
                  Como el ave fénix que renace del fuego más intenso, esta mujer transformó 
                  su herida en melodía, su rabia en cumbia, su soledad en celebración. 
                  El fuego que la quemó, hoy es el que la ilumina.
                </p>
                
                <div className="my-8 p-6 bg-black/60 rounded-xl border-l-4 border-red-500">
                  <p className="text-2xl font-light italic text-yellow-300">
                    No canta para olvidar, canta para celebrar que sigue viva.
                  </p>
                </div>
                
                <p className="text-lg leading-relaxed text-gray-200">
                  Alma Brava es música tropical con alma de fuego. Es la voz de las mujeres 
                  que no se rinden, que bailan sus heridas y las convierten en fuerza. 
                  Es cumbia, salsa y pasión. Es resiliencia hecha ritmo.
                </p>
              </div>
            </div>
          )}

          {activeSection === 'simbolo' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <Eye className="w-10 h-10 text-yellow-500" />
                <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">
                  El Fénix Tropical
                </h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 backdrop-blur-sm p-8 rounded-2xl border border-red-900/30">
                  <h3 className="text-2xl font-bold text-red-400 mb-4">Las Alas</h3>
                  <p className="text-gray-200 leading-relaxed">
                    Desplegadas hacia el cielo, representan la libertad conquistada. 
                    Cada pluma es un ritmo, cada movimiento es baile.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 backdrop-blur-sm p-8 rounded-2xl border border-red-900/30">
                  <h3 className="text-2xl font-bold text-red-400 mb-4">El Fuego</h3>
                  <p className="text-gray-200 leading-relaxed">
                    Rojo intenso, vivo, palpitante. Es la energía de la cumbia, 
                    el calor del escenario, el poder transformador de la música.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 backdrop-blur-sm p-8 rounded-2xl border border-red-900/30">
                  <h3 className="text-2xl font-bold text-red-400 mb-4">La Postura</h3>
                  <p className="text-gray-200 leading-relaxed">
                    Erguida, frontal, sin miedo. Mira de frente y responde con música. 
                    Su presencia es celebración, no venganza.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 backdrop-blur-sm p-8 rounded-2xl border border-red-900/30">
                  <h3 className="text-2xl font-bold text-red-400 mb-4">La Mirada</h3>
                  <p className="text-gray-200 leading-relaxed">
                    Penetrante, sabia, protectora. Es la intuición femenina hecha símbolo. 
                    Nada la engaña dos veces.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'elementos' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <Music className="w-10 h-10 text-yellow-500" />
                <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">
                  Elementos Sagrados
                </h2>
              </div>
              
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 backdrop-blur-sm p-10 rounded-2xl border border-red-900/30">
                  <div className="flex items-start gap-6">
                    <Music className="w-16 h-16 text-red-500 flex-shrink-0 mt-2" />
                    <div>
                      <h3 className="text-3xl font-bold text-red-400 mb-4">La Clave de Sol en Llamas</h3>
                      <p className="text-lg text-gray-200 leading-relaxed">
                        Es el lenguaje vital de Alma Brava. Las llamas representan 
                        la transformación del dolor en arte. La música es supervivencia, medicina, renacimiento.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 backdrop-blur-sm p-10 rounded-2xl border border-red-900/30">
                  <div className="flex items-start gap-6">
                    <Eye className="w-16 h-16 text-yellow-500 flex-shrink-0 mt-2" />
                    <div>
                      <h3 className="text-3xl font-bold text-yellow-400 mb-4">El Ojo de Horus</h3>
                      <p className="text-lg text-gray-200 leading-relaxed mb-6">
                        Ubicado en el pecho del fénix, simboliza protección, 
                        sabiduría e intuición femenina. Es sanación y poder interno.
                      </p>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="p-4 bg-black/40 rounded-lg text-center">
                          <p className="text-yellow-400 font-bold">Protección</p>
                        </div>
                        <div className="p-4 bg-black/40 rounded-lg text-center">
                          <p className="text-yellow-400 font-bold">Intuición</p>
                        </div>
                        <div className="p-4 bg-black/40 rounded-lg text-center">
                          <p className="text-yellow-400 font-bold">Visión</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'colores' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <Palette className="w-10 h-10 text-yellow-500" />
                <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">
                  Paleta Cromática
                </h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-8 rounded-2xl shadow-2xl bg-red-600">
                  <h3 className="text-3xl font-bold mb-2 text-white">Rojo Fuego</h3>
                  <p className="text-5xl font-mono mb-4 text-white">#E0301E</p>
                  <p className="text-lg leading-relaxed text-white">
                    Pasión, ritmo, energía vital. El color del escenario encendido.
                  </p>
                </div>
                
                <div className="p-8 rounded-2xl shadow-2xl bg-red-900">
                  <h3 className="text-3xl font-bold mb-2 text-white">Rojo Oscuro</h3>
                  <p className="text-5xl font-mono mb-4 text-white">#9B1B14</p>
                  <p className="text-lg leading-relaxed text-white">
                    Profundidad emocional. Fortaleza y determinación inquebrantable.
                  </p>
                </div>
                
                <div className="p-8 rounded-2xl shadow-2xl bg-yellow-500">
                  <h3 className="text-3xl font-bold mb-2 text-black">Dorado Cálido</h3>
                  <p className="text-5xl font-mono mb-4 text-black">#F6B400</p>
                  <p className="text-lg leading-relaxed text-black">
                    El brillo del renacimiento. Luz de los reflectores.
                  </p>
                </div>
                
                <div className="p-8 rounded-2xl shadow-2xl bg-black border-2 border-gray-700">
                  <h3 className="text-3xl font-bold mb-2 text-white">Negro</h3>
                  <p className="text-5xl font-mono mb-4 text-white">#000000</p>
                  <p className="text-lg leading-relaxed text-white">
                    Elegancia, poder y sofisticación. El fondo que hace resaltar el fuego.
                  </p>
                </div>
                
                <div className="p-8 rounded-2xl shadow-2xl bg-orange-500 md:col-span-2">
                  <h3 className="text-3xl font-bold mb-2 text-white">Coral</h3>
                  <p className="text-5xl font-mono mb-4 text-white">#FF6B4A</p>
                  <p className="text-lg leading-relaxed text-white">
                    El toque tropical. Alegría, fiesta y sabor latino.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'tipografia' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <Type className="w-10 h-10 text-yellow-500" />
                <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">
                  Tipografía
                </h2>
              </div>
              
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 backdrop-blur-sm p-10 rounded-2xl border border-red-900/30">
                  <h3 className="text-4xl font-bold text-red-400 mb-6">Tipografía Principal</h3>
                  <p className="text-6xl font-bold mb-4">Montserrat Bold</p>
                  <p className="text-gray-300 text-lg mb-8">
                    Para títulos principales y elementos destacados. Transmite fuerza y presencia.
                  </p>
                  <p className="text-5xl font-bold italic">Playfair Display Bold Italic</p>
                  <p className="text-gray-300 text-lg mt-4">
                    Para frases poéticas que requieren sofisticación y emoción.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 backdrop-blur-sm p-10 rounded-2xl border border-red-900/30">
                  <h3 className="text-4xl font-bold text-yellow-400 mb-6">Tipografía Secundaria</h3>
                  <p className="text-4xl font-semibold mb-4">Montserrat SemiBold</p>
                  <p className="text-gray-300 text-lg mb-8">
                    Para subtítulos y cuerpos de texto. Legibilidad y modernidad.
                  </p>
                  <p className="text-5xl font-bold tracking-wider">BEBAS NEUE</p>
                  <p className="text-gray-300 text-lg mt-4">
                    Para fechas y datos técnicos. Aporta ritmo visual y dinamismo.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'aplicaciones' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <ImageIcon className="w-10 h-10 text-yellow-500" />
                <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">
                  Aplicaciones Visuales
                </h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 backdrop-blur-sm p-8 rounded-2xl border border-red-900/30">
                  <h3 className="text-2xl font-bold text-red-400 mb-4">Versión a Color</h3>
                  <label className="cursor-pointer block">
                    {logos.principal ? (
                      <img src={logos.principal} alt="Logo" className="w-full rounded-lg shadow-xl" />
                    ) : (
                      <div className="w-full h-48 border-2 border-dashed border-red-700 rounded-lg flex flex-col items-center justify-center gap-3 hover:border-red-500 transition-colors">
                        <Upload className="w-10 h-10 text-red-500" />
                        <span className="text-gray-400">Subir logo a color</span>
                      </div>
                    )}
                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'principal')} className="hidden" />
                  </label>
                </div>
                
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 backdrop-blur-sm p-8 rounded-2xl border border-red-900/30">
                  <h3 className="text-2xl font-bold text-yellow-400 mb-4">Versión Monocromática</h3>
                  <label className="cursor-pointer block">
                    {logos.monocromatico ? (
                      <img src={logos.monocromatico} alt="Logo Mono" className="w-full rounded-lg shadow-xl" />
                    ) : (
                      <div className="w-full h-48 border-2 border-dashed border-yellow-700 rounded-lg flex flex-col items-center justify-center gap-3 hover:border-yellow-500 transition-colors">
                        <Upload className="w-10 h-10 text-yellow-500" />
                        <span className="text-gray-400">Subir monocromático</span>
                      </div>
                    )}
                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'monocromatico')} className="hidden" />
                  </label>
                </div>
                
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 backdrop-blur-sm p-8 rounded-2xl border border-red-900/30 md:col-span-2">
                  <h3 className="text-2xl font-bold text-red-400 mb-4">Versión Reducida</h3>
                  <label className="cursor-pointer block">
                    {logos.reducido ? (
                      <div className="flex justify-center">
                        <img src={logos.reducido} alt="Logo Reducido" className="h-32 rounded-lg shadow-xl" />
                      </div>
                    ) : (
                      <div className="w-full h-32 border-2 border-dashed border-red-700 rounded-lg flex flex-col items-center justify-center gap-3 hover:border-red-500 transition-colors">
                        <Upload className="w-10 h-10 text-red-500" />
                        <span className="text-gray-400">Subir versión reducida</span>
                      </div>
                    )}
                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'reducido')} className="hidden" />
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'tono' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <MessageCircle className="w-10 h-10 text-yellow-500" />
                <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">
                  Tono de Comunicación
                </h2>
              </div>
              
              <div className="bg-gradient-to-br from-red-950/40 to-black/40 backdrop-blur-sm p-10 rounded-2xl border border-red-900/30 space-y-6">
                <p className="text-xl text-gray-200">
                  Emocional, valiente, festivo y empoderado. La voz de Alma Brava celebra la fuerza femenina.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <div className="p-6 bg-black/60 rounded-xl border-l-4 border-red-500">
                    <p className="text-2xl font-light italic text-red-300">Del fuego nace la voz</p>
                  </div>
                  <div className="p-6 bg-black/60 rounded-xl border-l-4 border-yellow-500">
                    <p className="text-2xl font-light italic text-yellow-300">El ritmo de un alma que no se rinde</p>
                  </div>
                  <div className="p-6 bg-black/60 rounded-xl border-l-4 border-red-500 md:col-span-2">
                    <p className="text-2xl font-light italic text-red-300">Renacer suena así</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'usos' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <Sparkles className="w-10 h-10 text-yellow-500" />
                <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">
                  Aplicaciones Sugeridas
                </h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 p-8 rounded-2xl border border-red-900/30">
                  <h3 className="text-2xl font-bold text-red-400 mb-4">Portadas de Álbum</h3>
                  <p className="text-gray-200">Logo sobre fondos oscuros con efectos de fuego y texturas tropicales.</p>
                </div>
                
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 p-8 rounded-2xl border border-red-900/30">
                  <h3 className="text-2xl font-bold text-red-400 mb-4">Redes Sociales</h3>
                  <p className="text-gray-200">Versión reducida para perfiles. Posts con paleta cromática completa.</p>
                </div>
                
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 p-8 rounded-2xl border border-red-900/30">
                  <h3 className="text-2xl font-bold text-red-400 mb-4">Merchandising</h3>
                  <p className="text-gray-200">Camisetas, gorras, banderas. Logo a color o monocromático según fondo.</p>
                </div>
                
                <div className="bg-gradient-to-br from-red-950/40 to-black/40 p-8 rounded-2xl border border-red-900/30">
                  <h3 className="text-2xl font-bold text-red-400 mb-4">Escenografía</h3>
                  <p className="text-gray-200">Proyecciones, banners, iluminación con colores rojo fuego y dorado.</p>
                </div>
              </div>
              
              <div className="mt-12 p-8 bg-black/60 rounded-xl border border-yellow-600/30 text-center">
                <p className="text-3xl font-light italic text-yellow-300 mb-4">
                  El fuego que la quemó, hoy es el que la ilumina
                </p>
                <Flame className="w-16 h-16 text-red-500 mx-auto mt-6" />
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}