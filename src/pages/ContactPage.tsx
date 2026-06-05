import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSending(true);

    // Simulate sending (in production, this would call an edge function or email API)
    await new Promise((r) => setTimeout(r, 1000));

    setSending(false);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-50">
        <div className="bg-white rounded-2xl shadow-xl border border-orange-100 p-8 max-w-md mx-4 text-center">
          <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-extrabold text-gray-900">Сообщение отправлено!</h2>
          <p className="mt-3 text-gray-500">Мы ответим вам в ближайшее время. Спасибо за обращение!</p>
          <button
            onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
            className="mt-6 px-8 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold hover:from-orange-600 hover:to-orange-700 transition-all"
          >
            Отправить ещё
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-orange-50">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-200 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100 text-orange-700 text-sm font-medium mb-6">
              <MessageCircle className="w-4 h-4" />
              Связаться с нами
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Общайся <span className="bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">с нами</span>
            </h1>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Есть вопрос о питомце, хотите стать волонтёром или сотрудничать? Напишите нам — мы всегда рады помочь!
            </p>
          </div>
        </div>
      </section>

      {/* Contact info + Form */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-extrabold text-gray-900">Контактная информация</h2>
              <p className="text-gray-500">Свяжитесь с нами любым удобным способом</p>

              <div className="space-y-5">
                {[
                  { icon: Mail, label: 'Email', value: 'info@pethome.ru', href: 'mailto:info@pethome.ru' },
                  { icon: Phone, label: 'Телефон', value: '+7 (999) 123-45-67', href: 'tel:+79991234567' },
                  { icon: MapPin, label: 'Адрес', value: 'Москва, ул. Добрая, 42', href: null },
                  { icon: Clock, label: 'Часы работы', value: 'Пн-Вс: 9:00 — 20:00', href: null },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} className="text-gray-900 font-medium hover:text-orange-600 transition">{item.value}</a>
                      ) : (
                        <div className="text-gray-900 font-medium">{item.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social-like quick links */}
              <div className="pt-4 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Быстрые ссылки</h3>
                <div className="space-y-2">
                  <a href="/pets" className="block text-sm text-orange-600 hover:text-orange-700 font-medium transition">Найти питомца</a>
                  <a href="/about" className="block text-sm text-orange-600 hover:text-orange-700 font-medium transition">О нас</a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Напишите нам</h3>

                {error && (
                  <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-red-700">{error}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Ваше имя</label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Иван Иванов"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-400 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-400 transition"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Тема</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-400 transition bg-white"
                    >
                      <option value="">Выберите тему</option>
                      <option value="adoption">Усыновление питомца</option>
                      <option value="volunteer">Стать волонтёром</option>
                      <option value="partnership">Сотрудничество с приютом</option>
                      <option value="problem">Проблема с сайтом</option>
                      <option value="other">Другое</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Сообщение</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Расскажите, чем мы можем помочь..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-400 transition resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-lg shadow-orange-200 hover:shadow-xl hover:from-orange-600 hover:to-orange-700 transition-all disabled:opacity-60"
                  >
                    <Send className="w-5 h-5" />
                    {sending ? 'Отправляем...' : 'Отправить сообщение'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold text-gray-900">Как нас найти</h2>
            <p className="mt-2 text-gray-500">Приезжайте в наш офис</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-200 h-72 bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-10 h-10 text-orange-400 mx-auto mb-2" />
              <p className="text-gray-600 font-medium">Москва, ул. Добрая, 42</p>
              <p className="text-sm text-gray-400 mt-1">Офис PetHome</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
