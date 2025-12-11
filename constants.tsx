import React from 'react';
import { SlideContent } from './types';
import { 
  Target, 
  AlertTriangle, 
  TrendingUp, 
  Layers, 
  Settings, 
  Users, 
  DollarSign, 
  Building2, 
  Briefcase,
  Award,
  Zap,
  Plane,
  Ship,
  Train,
  ArrowRight,
  Factory,
  Cpu,
  Bot,
  Calendar,
  CreditCard,
  ShoppingCart,
  GraduationCap,
  Wrench,
  Monitor,
  Database,
  Globe,
  BarChart,
  Hammer
} from 'lucide-react';

export const MISIS_LOGO_URL = "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/MISIS_logo_2016.svg/2560px-MISIS_logo_2016.svg.png";

export const SLIDES: SlideContent[] = [
  {
    id: 1,
    title: "НАЦИОНАЛЬНЫЕ ПРОЕКТЫ РОССИИ",
    subtitle: "НИТУ МИСИС",
    layout: 'title',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-4 items-center h-full">
        <div className="md:col-span-7 flex flex-col justify-center h-full">
           <div className="bg-brand-surface border border-brand-dark/5 p-8 rounded-[2rem] relative overflow-hidden shadow-sm h-full flex flex-col justify-center">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
                  <Users className="w-64 h-64" />
              </div>
              
              <div className="space-y-6 relative z-10">
                  <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="h-px w-8 bg-brand-blue"></div>
                        <span className="text-xs font-bold text-brand-blue uppercase tracking-[0.2em]">Команда проекта</span>
                      </div>
                      <div className="space-y-1">
                          <p className="text-3xl lg:text-5xl font-display font-bold text-brand-dark uppercase leading-none">
                              Долгополов Алексей
                          </p>
                          <p className="text-3xl lg:text-5xl font-display font-bold text-brand-dark/60 uppercase leading-none">
                              Блохин Павел
                          </p>
                      </div>
                  </div>
                  
                  <div>
                      <span className="text-xs font-bold text-brand-dark/40 uppercase tracking-[0.2em] block mb-2">Группа</span>
                      <div className="inline-block bg-brand-dark text-white px-5 py-2 rounded-full font-display font-bold text-lg tracking-wide">
                          БТМО-25-2
                      </div>
                  </div>
              </div>
           </div>
        </div>

        <div className="md:col-span-5 relative h-full min-h-[300px]">
            <div className="absolute inset-0 bg-brand-dark rounded-[2rem] overflow-hidden group border border-brand-dark/5">
                 {/* 
                    PLACEHOLDER FOR USER PHOTO
                    Replace the src below with your uploaded photo URL. 
                    Previously: "https://images.unsplash.com/photo-1547449484-143d705f5195?q=80&w=1000&auto=format&fit=crop"
                 */}
                 <img 
                   src="https://images.unsplash.com/photo-1547449484-143d705f5195?q=80&w=1000&auto=format&fit=crop" 
                   alt="Фото авторов: Долгополов Алексей и Блохин Павел" 
                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                 />
                 {/* Subtle gradient at bottom for aesthetics, but keeps faces visible */}
                 <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-brand-dark/60 to-transparent"></div>
            </div>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: "ПРОМЫШЛЕННОЕ ОБЕСПЕЧЕНИЕ МОБИЛЬНОСТИ",
    subtitle: "НАЦИОНАЛЬНЫЙ ПРОЕКТ (2025–2036)",
    layout: 'title',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-4 items-stretch h-full">
        {/* Left Text Block */}
        <div className="md:col-span-7 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
               <div className="w-10 h-10 bg-brand-dark text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5" />
               </div>
               <div>
                  <h3 className="font-display text-xl font-bold uppercase mb-1">Стратегический контекст</h3>
                  <p className="text-brand-dark/70 text-base leading-snug max-w-xl">
                    Инструмент государственной технологической политики и структурной перестройки отраслей для достижения полного суверенитета.
                  </p>
               </div>
            </div>

            <div className="grid grid-cols-1 gap-3 mt-4">
               <div className="bg-brand-surface border border-brand-dark/5 p-5 rounded-2xl">
                  <span className="text-[0.65rem] font-bold uppercase tracking-widest text-brand-blue mb-1 block">Цель №1</span>
                  <p className="text-lg font-medium text-brand-dark leading-tight">Переход от импортозависимости к <span className="text-brand-blue bg-blue-100 px-1 rounded">технологическому суверенитету</span>.</p>
               </div>
               <div className="bg-brand-surface border border-brand-dark/5 p-5 rounded-2xl">
                  <span className="text-[0.65rem] font-bold uppercase tracking-widest text-brand-blue mb-1 block">Метод</span>
                  <p className="text-lg font-medium text-brand-dark leading-tight">Создание замкнутых производственно-технологических цепочек (полных циклов).</p>
               </div>
            </div>
          </div>
          
          <div className="mt-4 flex gap-3">
             <div className="px-5 py-2 rounded-full bg-brand-dark text-white font-display uppercase tracking-wider text-xs">2025 Старт</div>
             <div className="px-5 py-2 rounded-full border border-brand-dark text-brand-dark font-display uppercase tracking-wider text-xs">2036 Финиш</div>
          </div>
        </div>

        {/* Right Image Block - "Robot" style from reference */}
        <div className="md:col-span-5 relative h-full min-h-[300px]">
             <div className="absolute inset-0 bg-brand-dark rounded-[2rem] overflow-hidden group">
                 <img 
                   src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000" 
                   alt="Industrial Technology" 
                   className="w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-105 transition-transform duration-700"
                 />
                 <div className="absolute bottom-0 left-0 p-6">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-xl inline-block">
                        <p className="text-white font-display text-lg uppercase leading-none">
                          Будущее<br/>Транспорта
                        </p>
                    </div>
                 </div>
                 {/* Decorative Circle from reference */}
                 <div className="absolute top-6 right-6 w-16 h-16 rounded-full border border-white/20 flex items-center justify-center animate-[spin_10s_linear_infinite]">
                    <div className="w-12 h-12 rounded-full border border-white/10 border-dashed" />
                 </div>
             </div>
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: "ЦЕЛИ И ПРОБЛЕМЫ",
    layout: 'columns',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 h-full">
        {/* Goal Card */}
        <div className="flex flex-col h-full bg-brand-surface rounded-[2rem] p-6 border border-brand-dark/5">
            <div className="flex justify-between items-start mb-4">
               <h3 className="text-2xl font-display font-bold text-brand-dark uppercase">Национальная цель</h3>
               <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-white">
                  <Target className="w-4 h-4" />
               </div>
            </div>
            <p className="text-xl font-light text-brand-dark leading-tight mb-4 flex-shrink-0">
               Обеспечение полной <span className="font-medium underline decoration-brand-blue underline-offset-4">технологической независимости</span> в производстве транспортной продукции.
            </p>
            <div className="mt-auto h-40 lg:h-48 rounded-xl overflow-hidden relative">
                <img 
                    src="https://images.unsplash.com/photo-1531297461136-82lw9z1.jpg?auto=format&fit=crop&q=80&w=1000" 
                    alt="Technology Goal" 
                    className="w-full h-full object-cover grayscale contrast-125"
                />
                <div className="absolute inset-0 bg-brand-blue/20 mix-blend-multiply"></div>
            </div>
        </div>

        {/* Problems Card */}
        <div className="bg-brand-dark text-white rounded-[2rem] p-6 flex flex-col h-full relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-[80px]"></div>
          
          <h3 className="text-2xl font-display font-bold mb-4 relative z-10 flex items-center gap-3">
            Системные вызовы
            <AlertTriangle className="w-5 h-5 text-yellow-500" />
          </h3>
          
          <div className="space-y-3 flex-1 overflow-auto pr-2 relative z-10 custom-scrollbar">
            {[
                { title: "Исторические", desc: "Последствия деиндустриализации 90-х, разрушение связей." },
                { title: "Технологические", desc: "Критическая импортозависимость (ПО, чипы)." },
                { title: "Экономические", desc: "Дисбаланс между ВПК и гражданским сектором." },
                { title: "Кадровые", desc: "Разрыв компетенций вузов и индустрии." }
            ].map((item, idx) => (
                <div key={idx} className="group bg-white/5 hover:bg-white/10 p-4 rounded-xl transition-colors border border-white/5">
                    <span className="text-[0.65rem] font-bold text-brand-blue uppercase tracking-wider mb-0.5 block">{item.title}</span>
                    <p className="text-white/80 text-sm leading-tight">{item.desc}</p>
                </div>
            ))}
          </div>
        </div>
      </div>
    )
  },
  {
    id: 4,
    title: "ПОКАЗАТЕЛИ И СТРУКТУРА",
    layout: 'columns',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 h-full">
        {/* Indicators (Left 4 cols) */}
        <div className="md:col-span-5 flex flex-col gap-3">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-xs font-bold text-brand-dark/50 uppercase tracking-widest">
                Суверенитет 2030
            </h3>
            <TrendingUp className="w-4 h-4 text-brand-dark/50" />
          </div>
          
          {[
            { label: "Авиастроение", val: "50%", icon: <Plane className="w-5 h-5" /> },
            { label: "Судостроение", val: "45%", icon: <Ship className="w-5 h-5" /> },
            { label: "Ж/Д Транспорт", val: "81%", icon: <Train className="w-5 h-5" /> },
            { label: "Платформы", val: "80%", icon: <Zap className="w-5 h-5" /> },
          ].map((item, idx) => (
            <div key={idx} className="bg-brand-surface p-4 rounded-2xl flex items-center justify-between group hover:bg-white transition-colors shadow-sm border border-brand-dark/5">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-brand-beige flex items-center justify-center text-brand-dark group-hover:bg-brand-blue group-hover:text-white transition-colors">
                    {item.icon}
                 </div>
                 <span className="font-bold text-brand-dark uppercase text-xs tracking-wide">{item.label}</span>
              </div>
              <span className="text-2xl font-display font-bold text-brand-blue">{item.val}</span>
            </div>
          ))}
        </div>

        {/* Structure (Right 8 cols) */}
        <div className="md:col-span-7 bg-white rounded-[2rem] p-6 border border-brand-dark/5 relative overflow-hidden flex flex-col">
          <h3 className="text-xl font-display font-bold text-brand-dark mb-4 flex items-center gap-3">
             Федеральные проекты
             <div className="h-px bg-brand-dark/10 flex-1"></div>
          </h3>
          
          <div className="grid grid-cols-1 gap-3 h-full overflow-y-auto custom-scrollbar">
            {[
              "Производство самолетов и вертолетов",
              "Производство судов и судового оборудования",
              "Производство инновационного транспорта",
              "Разработка технологий и кадры"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-brand-beige transition-colors group cursor-default">
                <span className="text-3xl font-display font-bold text-brand-dark/10 group-hover:text-brand-blue transition-colors">0{i + 1}</span>
                <span className="text-base font-medium text-brand-dark leading-tight">{text}</span>
                <ArrowRight className="w-4 h-4 ml-auto text-brand-dark/20 group-hover:text-brand-blue opacity-0 group-hover:opacity-100 transition-all transform group-hover:-translate-x-1" />
              </div>
            ))}
          </div>

          {/* Decorative graphic at bottom */}
          <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-brand-blue to-transparent"></div>
        </div>
      </div>
    )
  },
  {
    id: 5,
    title: "МЕХАНИЗМ И РЕСУРСЫ",
    layout: 'standard',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
        {/* Actions Column */}
        <div className="space-y-4">
           <div className="flex items-center justify-between border-b-2 border-brand-dark/10 pb-2">
                <h3 className="text-lg font-display font-bold text-brand-dark uppercase">Ключевые треки</h3>
                <Settings className="w-5 h-5 text-brand-dark/40" />
           </div>

           <div className="space-y-3">
             {[
               { title: "Технологии", text: "Создание производственных платформ и локализация.", color: "bg-blue-100 text-blue-800" },
               { title: "Инфраструктура", text: "Зарядная сеть для электротранспорта.", color: "bg-green-100 text-green-800" },
               { title: "Кадры", text: "Лаборатории, инженерные классы, центры компетенций.", color: "bg-purple-100 text-purple-800" }
             ].map((card, i) => (
                <div key={i} className="bg-brand-surface p-4 rounded-2xl hover:shadow-md transition-shadow border border-brand-dark/5">
                    <div className={`inline-block px-2 py-0.5 rounded-md text-[0.65rem] font-bold uppercase tracking-wider mb-2 ${card.color}`}>
                        {card.title}
                    </div>
                    <p className="text-brand-dark/80 font-medium text-sm leading-tight">{card.text}</p>
                </div>
             ))}
           </div>
        </div>

        {/* Budget Column (Dark) */}
        <div className="bg-brand-dark rounded-[2rem] p-6 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-blue/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
          
          <div>
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                    <DollarSign className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl uppercase">Бюджет</h3>
            </div>
            
            <div className="space-y-1 mb-6">
                <span className="text-white/50 text-xs uppercase tracking-widest font-bold">План 2025-2027</span>
                <div className="text-6xl lg:text-8xl leading-none font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
                    678
                </div>
                <div className="text-lg text-white/80 font-medium">миллиардов рублей</div>
            </div>
          </div>

          <div className="bg-red-500/10 border border-red-500/30 p-4 rounded-2xl backdrop-blur-md">
             <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="text-red-400 w-4 h-4" />
                <span className="text-red-400 font-bold uppercase tracking-wider text-xs">Риск реализации</span>
             </div>
             <p className="text-white/70 text-sm leading-tight">
                Сокращение бюджета на 46.2% в 2026 году создает прямую угрозу целевым показателям.
             </p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 6,
    title: "УПРАВЛЕНИЕ И РЕЗУЛЬТАТ",
    layout: 'standard',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 h-full mt-2">
         {/* Governance (Left 4) */}
         <div className="md:col-span-4 space-y-3">
             <div className="bg-white p-6 rounded-[2rem] border border-brand-dark/5 flex flex-col justify-center min-h-[140px]">
                <h4 className="text-[0.6rem] text-brand-dark/40 uppercase font-bold tracking-widest mb-2">Исполнитель</h4>
                <div className="flex items-center gap-4">
                    <Building2 className="text-brand-blue w-7 h-7" />
                    <p className="text-lg font-bold text-brand-dark leading-tight">Минпромторг<br/>России</p>
                </div>
             </div>
             <div className="bg-brand-dark text-white p-6 rounded-[2rem] border border-brand-dark/5 flex flex-col justify-center min-h-[140px]">
                <h4 className="text-[0.6rem] text-white/40 uppercase font-bold tracking-widest mb-2">Куратор</h4>
                <div className="flex items-center gap-4">
                    <Users className="text-brand-blue w-7 h-7" />
                    <p className="text-lg font-bold text-white leading-tight">Правительство<br/>РФ</p>
                </div>
             </div>
         </div>

         {/* Results (Right 8) */}
         <div className="md:col-span-8 bg-[#E5E5E0] rounded-[2rem] p-6 relative overflow-hidden flex flex-col">
             {/* Tech Pattern */}
             <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#0A1628 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
             
             <h3 className="text-2xl font-display font-bold text-brand-dark mb-6 relative z-10">Ожидаемые результаты 2030</h3>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-3 relative z-10 flex-1">
                {[
                    { title: "Серия", desc: "МС-21, SSJ-NEW, Электромобили." },
                    { title: "Циклы", desc: "Полные цепочки от сырья до продукта." },
                    { title: "Люди", desc: "Инженерная элита для отрасли." }
                ].map((item, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-2xl shadow-sm border border-brand-dark/5 flex flex-col">
                        <div className="w-8 h-1 rounded-full bg-brand-blue mb-3"></div>
                        <h4 className="font-bold text-base text-brand-dark mb-1">{item.title}</h4>
                        <p className="text-brand-dark/60 text-xs leading-relaxed">{item.desc}</p>
                    </div>
                ))}
             </div>
             
             <div className="mt-6 relative h-24 lg:h-32 rounded-2xl overflow-hidden flex-shrink-0">
                 <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover grayscale opacity-50" />
                 <div className="absolute inset-0 bg-brand-dark/10 flex items-center justify-center">
                    <span className="bg-white/80 backdrop-blur px-3 py-1.5 rounded-full text-[0.65rem] font-bold uppercase tracking-widest text-brand-dark">Стратегический эффект</span>
                 </div>
             </div>
         </div>
      </div>
    )
  },
  {
    id: 7,
    title: "ВЫВОДЫ",
    layout: 'standard',
    content: (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        <div className="lg:col-span-2 space-y-4 flex flex-col">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-brand-dark flex items-center gap-2 uppercase tracking-wide">
                <Briefcase className="w-5 h-5 text-brand-blue" />
                Участники
            </h3>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
             <div className="bg-brand-surface p-5 rounded-[2rem] border border-brand-dark/5">
                <h4 className="font-bold text-brand-dark mb-1 text-sm">Промышленность</h4>
                <p className="text-xs text-brand-dark/60 leading-snug">ОАК, Ростех, судостроительные холдинги, Центр НАМИ.</p>
             </div>
             <div className="bg-brand-surface p-5 rounded-[2rem] border border-brand-dark/5">
                <h4 className="font-bold text-brand-dark mb-1 text-sm">Наука</h4>
                <p className="text-xs text-brand-dark/60 leading-snug">МАИ, СПбГМТУ, опорные вузы.</p>
             </div>
          </div>

          <div className="bg-brand-dark rounded-[2rem] overflow-hidden shadow-lg flex-1 relative min-h-[160px] group">
             <img 
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1000" 
                alt="Cooperation" 
                className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay grayscale group-hover:scale-105 transition-transform duration-700" 
             />
             <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h4 className="text-white font-display text-2xl uppercase leading-none mb-1">Синергия</h4>
                <p className="text-white/60 text-xs">Государство + Бизнес + Наука</p>
             </div>
         </div>
        </div>

        <div className="bg-brand-blue text-white rounded-[2rem] p-6 shadow-2xl relative overflow-hidden flex flex-col justify-center">
          <div className="absolute -right-10 -top-10 text-white/10">
            <Award className="w-40 h-40" />
          </div>
          
          <ul className="space-y-6 relative z-10">
             {[
                 { id: "01", text: "Стратегия реиндустриализации" },
                 { id: "02", text: "Необходимость кооперации" },
                 { id: "03", text: "Важный объект исследования" }
             ].map((item) => (
                <li key={item.id} className="flex gap-4 items-center">
                    <span className="text-4xl font-display font-bold text-white/30">{item.id}</span>
                    <p className="text-base font-medium leading-tight">{item.text}</p>
                </li>
             ))}
          </ul>
        </div>
      </div>
    )
  },
  {
    id: 8,
    title: "СРЕДСТВА ПРОИЗВОДСТВА И АВТОМАТИЗАЦИЯ",
    subtitle: "НАЦИОНАЛЬНЫЙ ПРОЕКТ (2025–2030)",
    layout: 'title',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-4 items-stretch h-full">
        <div className="md:col-span-7 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
               <div className="w-10 h-10 bg-brand-dark text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Factory className="w-5 h-5" />
               </div>
               <div>
                  <h3 className="font-display text-xl font-bold uppercase mb-1">Стратегический приоритет</h3>
                  <p className="text-brand-dark/70 text-base leading-snug max-w-xl">
                    Достижение «технологического суверенитета» РФ через создание замкнутых циклов производства критически важной продукции.
                  </p>
               </div>
            </div>

            <div className="grid grid-cols-1 gap-3 mt-4">
               <div className="bg-brand-surface border border-brand-dark/5 p-5 rounded-2xl">
                  <span className="text-[0.65rem] font-bold uppercase tracking-widest text-brand-blue mb-1 block">Цель</span>
                  <p className="text-lg font-medium text-brand-dark leading-tight">Полная независимость в <span className="text-brand-blue bg-blue-100 px-1 rounded">станкостроении и робототехнике</span>.</p>
               </div>
               <div className="bg-brand-surface border border-brand-dark/5 p-5 rounded-2xl">
                  <span className="text-[0.65rem] font-bold uppercase tracking-widest text-brand-blue mb-1 block">Проблема</span>
                  <p className="text-lg font-medium text-brand-dark leading-tight">Критическая импортозависимость от зарубежных систем автоматизации.</p>
               </div>
            </div>
          </div>
          
          <div className="mt-4 flex gap-3">
             <div className="px-5 py-2 rounded-full bg-brand-dark text-white font-display uppercase tracking-wider text-xs">2025 Старт</div>
             <div className="px-5 py-2 rounded-full border border-brand-dark text-brand-dark font-display uppercase tracking-wider text-xs">2030 Этап 1</div>
          </div>
        </div>

        <div className="md:col-span-5 relative h-full min-h-[300px]">
             <div className="absolute inset-0 bg-brand-dark rounded-[2rem] overflow-hidden group">
                 <img 
                   src="https://images.unsplash.com/photo-1612815154858-60aa4c46ae84?auto=format&fit=crop&q=80&w=1000" 
                   alt="Automation" 
                   className="w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-105 transition-transform duration-700"
                 />
                 <div className="absolute bottom-0 left-0 p-6">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-xl inline-block">
                        <p className="text-white font-display text-lg uppercase leading-none">
                          Индустрия<br/>4.0
                        </p>
                    </div>
                 </div>
                 <div className="absolute top-6 right-6 w-16 h-16 rounded-full border border-white/20 flex items-center justify-center animate-[spin_10s_linear_infinite]">
                    <div className="w-12 h-12 rounded-full border border-white/10 border-dashed" />
                 </div>
             </div>
        </div>
      </div>
    )
  },
  {
    id: 9,
    title: "ЦЕЛЬ И ПРОБЛЕМЫ",
    subtitle: "СРЕДСТВА ПРОИЗВОДСТВА И АВТОМАТИЗАЦИЯ",
    layout: 'columns',
    content: (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
         <div className="lg:col-span-5 bg-brand-surface p-6 rounded-[2rem] flex flex-col justify-center border border-brand-dark/5 relative overflow-hidden group">
             <div className="w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center mb-4 relative z-10">
                <Target className="text-white w-6 h-6" />
             </div>
             <h3 className="text-2xl font-display font-bold text-brand-dark mb-3 uppercase relative z-10">Национальная цель</h3>
             <p className="text-lg text-brand-dark/80 leading-relaxed relative z-10">
                 Достижение <span className="font-bold text-brand-blue">«технологического суверенитета»</span> Российской Федерации.
             </p>
             <img src="https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=1000&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-5 group-hover:opacity-10 transition-opacity grayscale" alt="Background" />
         </div>

         <div className="lg:col-span-7 space-y-3 flex flex-col justify-center">
             <h3 className="text-sm font-bold text-brand-dark/50 uppercase tracking-widest mb-1 flex items-center gap-2">
                 <AlertTriangle className="w-4 h-4" />
                 Ключевые проблемы
             </h3>
             {[
                 {text: "Критическая импортозависимость (станки, роботы, приводы).", icon: <Wrench className="w-4 h-4 text-orange-500" />},
                 {text: "Низкий уровень производительности труда (устаревший парк).", icon: <BarChart className="w-4 h-4 text-red-500" />},
                 {text: "Уязвимость производственных цепочек.", icon: <Layers className="w-4 h-4 text-purple-500" />},
                 {text: "Дефицит квалифицированных кадров для автоматизации.", icon: <Users className="w-4 h-4 text-blue-500" />}
             ].map((item, i) => (
                 <div key={i} className="bg-white p-4 rounded-xl flex items-center gap-4 border border-brand-dark/5 hover:shadow-md transition-shadow">
                     <div className="w-8 h-8 rounded-full bg-brand-surface flex items-center justify-center flex-shrink-0">
                        {item.icon}
                     </div>
                     <p className="text-brand-dark font-medium leading-tight text-sm">{item.text}</p>
                 </div>
             ))}
         </div>
      </div>
    )
  },
  {
    id: 10,
    title: "ЦЕЛЕВЫЕ ПОКАЗАТЕЛИ 2030",
    layout: 'standard',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 h-full mt-2">
         {[
             { title: "Оборудование", text: "Рост доли российского оборудования в капвложениях.", icon: <Factory className="w-5 h-5"/> },
             { title: "Производительность", text: "Увеличение производительности труда в обработке.", icon: <TrendingUp className="w-5 h-5"/> },
             { title: "Объем выпуска", text: "Рост выпуска станков, роботов и систем ЧПУ.", icon: <Cpu className="w-5 h-5"/> },
             { title: "Программное обеспечение", text: "Рост доли российского промышленного ПО.", icon: <Monitor className="w-5 h-5"/> },
             { title: "Роботизация", text: "Внедрение отечественных роботов и комплексов.", icon: <Bot className="w-5 h-5"/> }
         ].map((item, i) => (
             <div key={i} className="bg-brand-surface p-4 rounded-[1.5rem] border border-brand-dark/5 flex flex-col group hover:bg-white hover:shadow-lg transition-all relative overflow-hidden">
                 <div className="w-10 h-10 bg-brand-beige rounded-full flex items-center justify-center mb-2 group-hover:bg-brand-blue group-hover:text-white transition-colors relative z-10">
                     {item.icon}
                 </div>
                 <h4 className="font-bold text-base text-brand-dark mb-1 relative z-10">{item.title}</h4>
                 <p className="text-xs text-brand-dark/60 leading-relaxed relative z-10">{item.text}</p>
                 <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-brand-dark/5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
             </div>
         ))}
         
         <div className="bg-brand-dark rounded-[1.5rem] overflow-hidden relative group">
             <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-110 transition-transform duration-700" alt="Tech" />
             <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
                 <p className="text-white font-display text-lg uppercase font-bold">Интеллектуальная<br/>Автоматизация</p>
             </div>
         </div>
      </div>
    )
  },
  {
    id: 11,
    title: "МЕРОПРИЯТИЯ И РЕСУРСЫ",
    layout: 'standard',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full">
         <div className="md:col-span-8 space-y-4">
             <div className="bg-brand-surface p-5 rounded-[2rem] border border-brand-dark/5 relative overflow-hidden">
                 <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                        <CreditCard className="text-brand-blue w-5 h-5" />
                        <h4 className="font-display font-bold text-lg uppercase">Поддержка бизнеса</h4>
                    </div>
                    <p className="text-brand-dark/70 text-sm">Субсидии на НИОКР, льготная «промышленная ипотека» для закупки оборудования.</p>
                 </div>
             </div>

             <div className="bg-brand-surface p-5 rounded-[2rem] border border-brand-dark/5">
                 <div className="flex items-center gap-3 mb-2">
                     <ShoppingCart className="text-green-600 w-5 h-5" />
                     <h4 className="font-display font-bold text-lg uppercase">Стимулирование спроса</h4>
                 </div>
                 <p className="text-brand-dark/70 text-sm">Квоты на закупку российской продукции госкомпаниями, таможенно-тарифное регулирование.</p>
             </div>

             <div className="bg-brand-surface p-5 rounded-[2rem] border border-brand-dark/5">
                 <div className="flex items-center gap-3 mb-2">
                     <GraduationCap className="text-purple-600 w-5 h-5" />
                     <h4 className="font-display font-bold text-lg uppercase">Инфраструктура и кадры</h4>
                 </div>
                 <p className="text-brand-dark/70 text-sm">Индустриальные парки, технопарки, центры компетенций в вузах.</p>
             </div>
         </div>

         <div className="md:col-span-4 bg-brand-dark rounded-[2.5rem] p-6 text-white flex flex-col justify-center relative overflow-hidden">
             <img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=1000" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay" alt="Money" />
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-blue/30 rounded-full blur-[50px]"></div>
             <div className="relative z-10">
                 <h4 className="text-brand-blue font-bold uppercase tracking-widest text-xs mb-3">Финансирование до 2030</h4>
                 <div className="text-5xl font-display font-bold leading-none mb-2">>1.3</div>
                 <div className="text-xl font-light opacity-80">триллиона рублей</div>
                 <p className="text-[0.65rem] mt-4 opacity-50">Федеральный бюджет + регионы + внебюджетные источники</p>
             </div>
         </div>
      </div>
    )
  },
  {
    id: 12,
    title: "УПРАВЛЕНИЕ ПРОЕКТОМ",
    layout: 'standard',
    content: (
       <div className="grid grid-cols-1 md:grid-cols-3 gap-5 h-full mt-4">
           <div className="bg-brand-surface p-6 rounded-[2rem] flex flex-col items-center text-center border border-brand-dark/5 justify-center">
               <Building2 className="w-12 h-12 text-brand-dark/20 mb-4" />
               <h4 className="text-[0.6rem] font-bold uppercase tracking-widest text-brand-dark/50 mb-2">Ответственный орган</h4>
               <p className="text-lg font-bold text-brand-dark">Минпромторг России</p>
           </div>

           <div className="bg-white p-6 rounded-[2rem] flex flex-col items-center text-center border border-brand-dark/5 shadow-sm relative overflow-hidden group">
               <div className="w-20 h-20 rounded-full overflow-hidden mb-3 border-2 border-brand-blue/20">
                   <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Denis_Manturov_2022.jpg/440px-Denis_Manturov_2022.jpg" className="w-full h-full object-cover" alt="Manturov" />
               </div>
               <h4 className="text-[0.6rem] font-bold uppercase tracking-widest text-brand-dark/50 mb-1">Ответственный</h4>
               <p className="text-base font-bold text-brand-dark leading-tight">Мантуров Денис<br/>Валентинович</p>
               <p className="text-[0.65rem] text-brand-dark/60 mt-1">Министр промышленности и торговли РФ</p>
           </div>

           <div className="bg-brand-dark text-white p-6 rounded-[2rem] flex flex-col items-center text-center border border-brand-dark/5 shadow-lg relative overflow-hidden">
               <div className="w-20 h-20 rounded-full overflow-hidden mb-3 border-2 border-white/20">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Andrey_Belousov_05-2024.jpg/440px-Andrey_Belousov_05-2024.jpg" className="w-full h-full object-cover" alt="Belousov" />
               </div>
               <h4 className="text-[0.6rem] font-bold uppercase tracking-widest text-white/50 mb-1">Куратор</h4>
               <p className="text-base font-bold text-white leading-tight">Белоусов Андрей<br/>Ремович</p>
               <p className="text-[0.65rem] text-white/60 mt-1">Первый заместитель Председателя Правительства РФ</p>
           </div>
       </div>
    )
  },
  {
    id: 13,
    title: "ПЛАНИРУЕМЫЕ РЕЗУЛЬТАТЫ",
    layout: 'standard',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full">
         <div className="md:col-span-5 bg-white p-6 rounded-[2rem] border border-brand-dark/5 flex flex-col">
             <div className="inline-block bg-brand-blue/10 text-brand-blue px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 w-fit">
                 К 2030 году
             </div>
             <ul className="space-y-3 flex-1">
                 <li className="flex gap-3 text-brand-dark">
                     <span className="w-1.5 h-1.5 mt-2 bg-brand-blue rounded-full flex-shrink-0"></span>
                     <span className="text-sm">Сформированы устойчивые цепочки производства критически важных средств.</span>
                 </li>
                 <li className="flex gap-3 text-brand-dark">
                     <span className="w-1.5 h-1.5 mt-2 bg-brand-blue rounded-full flex-shrink-0"></span>
                     <span className="text-sm">Обеспечена технологическая независимость по базовым позициям.</span>
                 </li>
                 <li className="flex gap-3 text-brand-dark">
                     <span className="w-1.5 h-1.5 mt-2 bg-brand-blue rounded-full flex-shrink-0"></span>
                     <span className="text-sm">Завершена первая волна модернизации на сотнях предприятий.</span>
                 </li>
             </ul>
         </div>

         <div className="md:col-span-7 bg-brand-dark text-white p-6 rounded-[2rem] border border-brand-dark/5 relative overflow-hidden flex flex-col justify-between">
             <div className="absolute inset-0">
                 <img src="https://images.unsplash.com/photo-1517430816045-df4b7de8db2e?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover opacity-20 mix-blend-screen grayscale" alt="Future" />
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent"></div>
             </div>
             
             <div className="relative z-10">
                 <div className="inline-block bg-white/10 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-sm">
                     К 2036 году
                 </div>
                 <ul className="space-y-3">
                     <li className="flex gap-3">
                         <Globe className="w-4 h-4 text-brand-blue flex-shrink-0" />
                         <span className="text-sm">Полный технологический суверенитет в сфере средств производства.</span>
                     </li>
                     <li className="flex gap-3">
                         <Globe className="w-4 h-4 text-brand-blue flex-shrink-0" />
                         <span className="text-sm">Российские решения конкурентоспособны на глобальных рынках.</span>
                     </li>
                     <li className="flex gap-3">
                         <Globe className="w-4 h-4 text-brand-blue flex-shrink-0" />
                         <span className="text-sm">Промышленность работает на отечественном технологическом стеке.</span>
                     </li>
                 </ul>
             </div>
         </div>
      </div>
    )
  },
  {
    id: 14,
    title: "УЧАСТНИКИ И СОБЫТИЯ",
    layout: 'columns',
    content: (
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
           <div className="space-y-4">
               <h3 className="text-lg font-display font-bold text-brand-dark uppercase border-b pb-2 flex items-center gap-2">
                   <Building2 className="w-5 h-5" />
                   Ключевые организации
               </h3>
               <div className="space-y-3">
                   <div className="bg-brand-surface p-4 rounded-xl flex gap-3 items-start">
                       <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-brand-dark font-bold text-xs border border-brand-dark/10">Р</div>
                       <div>
                           <h4 className="font-bold text-brand-dark text-sm">Росатом (Станкопром)</h4>
                           <p className="text-xs text-brand-dark/60 mt-0.5 leading-snug">Серийное производство металлообрабатывающих станков.</p>
                       </div>
                   </div>
                   <div className="bg-brand-surface p-4 rounded-xl flex gap-3 items-start">
                       <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-brand-dark font-bold text-xs border border-brand-dark/10">Р</div>
                       <div>
                           <h4 className="font-bold text-brand-dark text-sm">Ростех</h4>
                           <p className="text-xs text-brand-dark/60 mt-0.5 leading-snug">Разработка промышленных роботов и систем автоматизации.</p>
                       </div>
                   </div>
                   <div className="bg-brand-surface p-4 rounded-xl flex gap-3 items-start">
                       <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-brand-dark font-bold text-xs border border-brand-dark/10">Т</div>
                       <div>
                           <h4 className="font-bold text-brand-dark text-sm">Технополис «Москва»</h4>
                           <p className="text-xs text-brand-dark/60 mt-0.5 leading-snug">Площадка для разработки средств автоматизации.</p>
                       </div>
                   </div>
               </div>
           </div>

           <div className="space-y-4">
               <h3 className="text-lg font-display font-bold text-brand-dark uppercase border-b pb-2 flex items-center gap-2">
                   <Calendar className="w-5 h-5" />
                   Ключевые события
               </h3>
               
               <div className="relative h-32 rounded-xl overflow-hidden group mb-3">
                   <img src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=1000&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Exhibition" />
                   <div className="absolute inset-0 bg-brand-dark/40 flex items-center justify-center">
                       <span className="text-white font-bold text-lg tracking-widest uppercase border-2 border-white px-3 py-1">Innoprom</span>
                   </div>
               </div>

               <div className="space-y-2">
                   {[
                       { name: "ИННОПРОМ", desc: "Главная промышленная выставка (Екатеринбург)." },
                       { name: "Лидеры производства", desc: "Всероссийский конкурс по внедрению ПО." },
                       { name: "ЦИПР", desc: "Конференция «Цифровая индустрия промышленной России»." }
                   ].map((event, i) => (
                       <div key={i} className="flex gap-3 items-center bg-white p-2.5 rounded-lg border border-brand-dark/5 hover:bg-brand-surface transition-colors">
                           <div className="w-1.5 h-1.5 rounded-full bg-brand-blue flex-shrink-0"></div>
                           <div>
                               <h4 className="font-bold text-brand-dark text-xs">{event.name}</h4>
                               <p className="text-[0.65rem] text-brand-dark/60">{event.desc}</p>
                           </div>
                       </div>
                   ))}
               </div>
           </div>
       </div>
    )
  }
];