// Подключение к Supabase.
// supabaseUrl  — «Project URL» вашего проекта (https://xxxx.supabase.co)
// supabaseKey  — «Publishable key» (sb_publishable_…) или старый «anon public» ключ.
//                Он публичный по задумке: его можно хранить в коде сайта.
// НИКОГДА не вставляйте сюда «secret» / «service_role» ключ или пароль базы данных.
window.TANKOVKA_CONFIG = {
  supabaseUrl: 'https://xbjculwalwtgcimdobej.supabase.co',
  supabaseKey: 'sb_publishable_Q7jrJCG7XojqWsV9JzLtTA_NN7tCwLq',
  // кнопка «Забыли пароль?»: включить, когда в Supabase настроена отправка писем (SMTP)
  passwordReset: false,
};
