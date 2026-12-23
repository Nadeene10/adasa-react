
export default function Values() {
  return (
    <>
    <section className="py-20 bg-[#111111] border-y border-[#262626]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
        <span className="w-1.5 h-8 bg-gradient-to-b from-orange-500 to-yellow-500 rounded-full"></span>
        قيمنا
        <span className="w-1.5 h-8 bg-gradient-to-b from-yellow-500 to-orange-500 rounded-full"></span>
      </h2>
      <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
        المبادئ التي نؤمن بها ونسعى لتقديمها لكل محبي التصوير الفوتوغرافي
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="group p-6 bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-300 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
        <div className="relative">
          <i className="fa-solid fa-camera text-4xl text-orange-500 mb-4 block"></i>
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
            الجودة والإبداع
          </h3>
          <p className="text-neutral-400 text-sm">
            محتوى احترافي يساعدك على تطوير مهاراتك في التصوير
          </p>
        </div>
      </div>

      <div className="group p-6 bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-300 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600 to-orange-400 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
        <div className="relative">
          <i className="fa-solid fa-lightbulb text-4xl text-orange-500 mb-4 block"></i>
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
            التعلم والتطوير
          </h3>
          <p className="text-neutral-400 text-sm">
            نصائح وتقنيات عملية تناسب المبتدئين والمحترفين
          </p>
        </div>
      </div>

      <div className="group p-6 bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-300 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
        <div className="relative">
          <i className="fa-solid fa-users text-4xl text-orange-500 mb-4 block"></i>
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
            مجتمع المصورين
          </h3>
          <p className="text-neutral-400 text-sm">
            مشاركة الخبرات والأفكار مع محبي التصوير
          </p>
        </div>
      </div>

      <div className="group p-6 bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-300 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600 to-orange-400 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
        <div className="relative">
          <i className="fa-solid fa-arrows-rotate text-4xl text-orange-500 mb-4 block"></i>
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
            مواكبة التطور
          </h3>
          <p className="text-neutral-400 text-sm">
            أحدث تقنيات التصوير والمعدات والاتجاهات الجديدة
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
    
    </>
  )
}
