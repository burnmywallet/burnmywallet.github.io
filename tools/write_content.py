import json, collections
def load(p): return json.load(open(p), object_pairs_hook=collections.OrderedDict)
def save(p,d): json.dump(d, open(p,'w'), ensure_ascii=False, indent=2)

AR='site/content.ar.json'; EN='site/content.en.json'

LABELS = {
 'ar': {'objective':'الفكرة','role':'إسهامي','architecture':'المعمارية','features':'أبرز ما بُني',
        'facts':'أرقام من الكود','capabilities':'الميزات بالتفصيل','challenges':'التحديات','direction':'الحالة والتوجه'},
 'en': {'objective':'The idea','role':'My part','architecture':'Architecture','features':'Highlights',
        'facts':'Numbers from the code','capabilities':'Features in detail','challenges':'Challenges','direction':'Status and next'},
}

BS = {
 'ar': dict(
  sub="منصة تواصل اجتماعي مفتوحة المصدر — منشورات وخلاصة وأصدقاء وإشعارات",
  objective="منصة تواصل اجتماعي حقيقية مبنية من الصفر على قاعدة بيانات: حسابات وملفات شخصية ورسم متابعة وضوابط خصوصية، ثم منشورات وخلاصة وتفاعلات وتعليقات ومرفقات وأصدقاء وإشعارات. كل ميزة موصولة من الواجهة إلى الـAPI إلى PostgreSQL، والصلاحيات والتحقق مفروضة على السيرفر لا على المتصفح.",
  role="أبني المنصة بالكامل: المعمارية، وقاعدة البيانات، والباك إند، والواجهة، والاختبارات، والتوثيق.",
  architecture=dict(
    text="واجهة React بـTypeScript تتكلم مع API بـFastAPI، والاثنان خلف أصل واحد (nginx يمرر /api)، فالكوكيز وقواعد CSRF تفضل بسيطة. الباك إند مقسّم: مسارات للـHTTP فقط، وservices لقواعد العمل، وmodels لـSQLAlchemy، وschemas لـPydantic. قرارات الخصوصية في مكان واحد يمر عليه كل مسار، وكل طلب معاملة واحدة: تنجح تـcommit أو ترجع بالكامل.",
    layers=[
      {'t':'الواجهة','items':['React 18 وTypeScript وVite','TanStack Query للبيانات','Tailwind والثيمات كمتغيرات CSS','عربي وإنجليزي مع RTL']},
      {'t':'الخدمة','items':['FastAPI وSQLAlchemy 2','مسارات ← خدمات ← موديلات','JWT قصير وrefresh دوّار','تحديد معدل وحماية CSRF']},
      {'t':'البيانات والتشغيل','items':['PostgreSQL 16 وترحيلات Alembic','تخزين ميديا كواجهة (قرص الآن، S3 لاحقًا)','بريد عبر outbox في التطوير وSMTP في الإنتاج','Docker Compose وGitHub Actions']},
    ]),
  groups=[
    {'t':'الحسابات والجلسات','items':[
      'تسجيل ودخول وخروج، وتحقّق من البريد قبل تفعيل الحساب',
      'رمز وصول JWT قصير العمر (15 دقيقة) مع رمز تحديث دوّار',
      'كشف إعادة استخدام رمز التحديث: تُلغى عائلة الجلسة كلها وتُسجَّل في التدقيق',
      'إدارة الجلسات والأجهزة، وإلغاء جلسة واحدة أو الكل، وسجل دخول',
      'قفل بعد محاولات فاشلة، وتغيير كلمة المرور يلغي الجلسات الأخرى',
      'مصادقة بخطوتين TOTP مع ثمانية أكواد احتياطية مشفّرة',
      'تجزئة كلمات المرور بـscrypt، بلا حد 72 بايت']},
    {'t':'الملفات الشخصية والخصوصية','items':[
      'اسم وبايو ومكان وموقع وتاريخ ميلاد بخصوصية مستقلة لكل حقل',
      'صورة وغلاف بمعالجة حقيقية: تحقق من البايتات، وتصغير، وتحويل WebP، وصورة مصغّرة',
      'بروفايل عام أو خاص، وطلبات متابعة، وقوائم متابعين ومتابَعين',
      'حظر يُخفي المحظور من البحث والخلاصة',
      'تصدير بيانات الحساب، وتعطيل الحساب أو حذفه']},
    {'t':'المحتوى: المنشورات والخلاصة','items':[
      'منشورات نصية، وصور، وصور متعددة، ومعاينة روابط، ونص بخلفية، واستطلاعات',
      'خلاصة زمنية ومرتبة بترقيم keyset لا offsets',
      'تفاعلات، وتعليقات بردود متداخلة، وتعديل وحذف',
      'حفظ وإخفاء المنشورات، وإعادة نشر',
      'هاشتاجات وإشارات، وأصدقاء (متابعة متبادلة) منفصلين عن المتابعة',
      'رؤية المنشور مفروضة على السيرفر: خاص، أو للمتابعين، أو عام']},
    {'t':'الإشعارات','items':[
      'إشعارات بأنواعها مع تفضيلات لكل نوع على حدة',
      'عدّاد غير مقروء وتعليم كمقروء',
      'بريد عبر outbox في التطوير وSMTP في الإنتاج']},
    {'t':'الأمان والإدارة','items':[
      'صلاحيات RBAC وتحقّق من المدخلات على كل مسار',
      'رؤوس أمان، وتحديد معدل، وCSRF على تدوير الجلسة',
      'سجل تدقيق للأحداث الحساسة',
      'لوحة إدارة: إحصاءات، وبحث حسابات، وإيقاف وحظر وإرجاع']},
    {'t':'الواجهة','items':[
      'أربعة ثيمات: Bsocial Dark وBsocial Light وMidnight وEmber',
      'عربي وإنجليزي مع RTL كامل واتجاه محسوب',
      'سكيلتون وتوست ونوافذ، وتخطيطات موبايل وسطح مكتب',
      'لا أزرار فاضية: أي ميزة غير مبنية غير ظاهرة']},
  ],
  facts=[{'v':'173','k':'اختبار آلي'},{'v':'79','k':'نقطة API'},{'v':'25','k':'جدول قاعدة بيانات'},{'v':'4','k':'ثيمات'}],
  challenges=[
    {'t':'ثغرات خصوصية في التفاصيل','d':'اختبارات مصفوفة الخصوصية كشفت ثلاث ثغرات: ميديا منشور خاص تُقرأ مباشرة، وملفات مستخدم محذوف تفضل، وحساب معطّل يفضل ظاهر. القرار اتقفل في مكان واحد: دالة واحدة تحدد ما يراه الزائر، وكل مسار يمر عليها.'},
    {'t':'سرقة رمز التحديث','d':'رمز التحديث يُخزَّن كـhash فقط، وكل تدوير يعلّم القديم مستخدمًا. تقديم رمز مستخدم قبل كده يُعامَل كسرقة: تُلغى الجلسة كلها وتُسجَّل.'},
    {'t':'CSRF مع الكوكي','d':'تدوير الجلسة بالكوكي يحتاج ترويسة X-CSRF:1، ففورم من موقع آخر لا يقدر يدوّر جلسة. واستعادة الجلسة عند تحميل الصفحة تتم مرة واحدة وترسل الترويسة.'},
    {'t':'إعدادات خطرة','d':'الـAPI يرفض أن يشتغل بمفتاح SECRET_KEY فاضي أو قصير أو placeholder — الشرط مطبّق في الكود لا في التوثيق.'},
    {'t':'واجهة بلا وعود كاذبة','d':'أي ميزة غير مبنية غير ظاهرة في الواجهة، فالمنتج لا يوعد بشيء غير موجود.'},
  ],
  status={'state':'building','label':'قيد التطوير'},
  note="قيد التطوير. المرحلتان الأولى والثانية مكتملتان — حسابات وملفات شخصية، ثم منشورات وخلاصة وتفاعلات وتعليقات — والثالثة نزلت جزئيًا: مرفقات الصور والفيديو، والأصدقاء، والإشعارات.",
  nextGroups=[{'t':'المرحلة الجاية','items':['المحادثات الحقيقية عبر WebSockets','الستوريز والريلز','المجموعات والصفحات والبحث العام','لوحة إدارة كاملة ومودريشن']}],
 ),
 'en': dict(
  sub="An open-source social network — posts, feed, friends and notifications",
  objective="A real social platform built from the ground up on a database: accounts, profiles, a follow graph and privacy controls, then posts, a feed, reactions, comments, attachments, friends and notifications. Every feature is wired from the interface to the API to PostgreSQL, and permissions and validation are enforced on the server, not in the browser.",
  role="I build the whole platform: the architecture, the database, the backend, the interface, the tests and the documentation.",
  architecture=dict(
    text="A React and TypeScript client talks to a FastAPI JSON API, both behind one origin (nginx proxies /api), so cookies and CSRF rules stay simple. The backend is layered: routes handle HTTP only, services hold the business rules, models are SQLAlchemy, schemas are Pydantic. Privacy decisions live in one function that every route goes through, and each request is one transaction that either commits or rolls back whole.",
    layers=[
      {'t':'Interface','items':['React 18, TypeScript, Vite','TanStack Query for data','Tailwind and CSS-variable themes','Arabic and English with RTL']},
      {'t':'Service','items':['FastAPI and SQLAlchemy 2','routes to services to models','Short JWT with rotating refresh','Rate limiting and CSRF']},
      {'t':'Data and operations','items':['PostgreSQL 16 with Alembic migrations','Media storage behind an interface (disk now, S3 later)','Email through an outbox in dev, SMTP in production','Docker Compose and GitHub Actions']},
    ]),
  groups=[
    {'t':'Accounts and sessions','items':[
      'Register, sign in and out, email verification before activation',
      'A 15-minute JWT access token with a rotating refresh token',
      'Refresh reuse is treated as theft: the session family is revoked and audited',
      'Session and device management, revoke one or all, sign-in history',
      'Lockout after repeated failures; a password change revokes other sessions',
      'TOTP two-factor with eight encrypted backup codes',
      'scrypt password hashing, with no 72-byte truncation']},
    {'t':'Profiles and privacy','items':[
      'Name, bio, location, website and birthday, each with its own visibility',
      'Avatar and cover with real image work: magic-byte checks, resize, WebP, thumbnail',
      'Public or private profiles, follow requests, follower and following lists',
      'Blocking hides the blocked account from search and the feed',
      'Account data export, deactivation and deletion']},
    {'t':'Content: posts and feed','items':[
      'Text posts, images, multiple images, link previews, background text and polls',
      'Chronological and ranked feed with keyset pagination, not offsets',
      'Reactions, comments with nested replies, editing and deleting',
      'Saved and hidden posts, and reposts',
      'Hashtags and mentions; friends (mutual follow) kept separate from following',
      'Post visibility enforced on the server: private, followers, public']},
    {'t':'Notifications','items':[
      'Typed notifications with per-type preferences',
      'Unread counts and mark-as-read',
      'Email through an outbox in dev and SMTP in production']},
    {'t':'Security and admin','items':[
      'Role-based access control and input validation on every route',
      'Security headers, rate limiting, and CSRF on session rotation',
      'An audit log for sensitive events',
      'Admin: platform statistics, account search, suspend, ban, reinstate']},
    {'t':'Interface','items':[
      'Four themes: Bsocial Dark, Bsocial Light, Midnight and Ember',
      'Arabic and English with full RTL and a computed direction',
      'Skeletons, toasts, modals, desktop and mobile layouts',
      'No empty buttons: anything not built is not shown']},
  ],
  facts=[{'v':'173','k':'automated tests'},{'v':'79','k':'API endpoints'},{'v':'25','k':'database tables'},{'v':'4','k':'themes'}],
  challenges=[
    {'t':'Privacy holes in the detail','d':'A privacy matrix suite found three holes: private-post media was readable directly, a deleted user\'s files stayed, and a deactivated account stayed visible. The decision moved to one place: a single function decides what a viewer may see, and every route goes through it.'},
    {'t':'Refresh-token theft','d':'Refresh tokens are stored as hashes only, and every rotation marks the old one used. Presenting a used token is treated as theft: the whole session family is revoked and audited.'},
    {'t':'CSRF with a cookie','d':'Cookie-based rotation requires an X-CSRF:1 header, so a form on another site cannot rotate a session. Session restore on page load runs once and sends that header.'},
    {'t':'Dangerous defaults','d':'The API refuses to start with an empty, short or placeholder SECRET_KEY — the rule lives in the code, not in the documentation.'},
    {'t':'An interface that promises nothing false','d':'Any feature that is not built is not shown, so the product never offers something that does not exist.'},
  ],
  status={'state':'building','label':'In development'},
  note="In development. Phases one and two are complete — accounts and profiles, then posts, feed, reactions and comments — and phase three has shipped in part: image and video attachments, friends, and notifications.",
  nextGroups=[{'t':'Next','items':['Messaging over WebSockets','Stories and reels','Groups, pages and global search','A full admin dashboard and moderation']}],
 ),
}

LOG = {
 'ar': dict(
  sub="نظام مخازن ومبيعات بوثائق تُعتمد و33 تقريرًا",
  objective="نظام إدارة مخازن ومبيعات للشركات: مخازن وأصناف وأرصدة لحظية، وكل حركة تمر في مستند (استلام، صرف، تحويل، مرتجع، جرد) له مسار اعتماد، وكل رقم في التقارير مأخوذ من حركات مخزون مسجّلة لا من حسابات في الواجهة.",
  role="بنيت النظام بالكامل: قاعدة البيانات، والباك إند، والواجهة، والتقارير، والاختبارات، وأدلة التشغيل على لينكس وويندوز.",
  architecture=dict(
    text="FastAPI وMySQL في طبقات: مسارات للـHTTP، وservices لقواعد العمل، وmodels للبيانات. كل مستند يمشي مسودة ← اعتماد، والاعتماد وحده هو ما يولّد حركة المخزون وقيد الـledger. الصلاحيات تُفحص في الخدمة لا في الواجهة، ونطاق المخازن يُحسب لكل مستخدم على حدة.",
    layers=[
      {'t':'الواجهة','items':['صفحات HTML وCSS وJS بلا فريمورك','عربي RTL ووضع ليلي','mobile-first وتخطيطات 1366 إلى 1920']},
      {'t':'الخدمة','items':['FastAPI وSQLAlchemy','خدمات المستندات والتقارير والصلاحيات','جلسات وسجل تدقيق وحدود معدل']},
      {'t':'البيانات والتشغيل','items':['MySQL و34 جدولًا وترحيلات Alembic','نسخ احتياطية يدوية وتلقائية','نشر على لينكس وويندوز']},
    ]),
  groups=[
    {'t':'المخزون والعمليات','items':[
      'مخازن هرمية: رئيسي وفروع، وأرصدة لحظية في كل مخزن',
      'أصناف بتصنيفات ومجموعات ووحدات قياس مرنة، وباركود',
      'استلام من الموردين، وصرف لجهات متعددة، وتحويلات بين المخازن',
      'مرتجعات للموردين ومن الجهات، وجرد مخزني بتسويات تلقائية',
      'Ledger كامل لكل حركة، وربط كارت الصنف بحركاته']},
    {'t':'الوثائق والاعتماد','items':[
      'كل مستند مسودة قابلة للتعديل، والاعتماد هو ما يؤثر في الأرصدة',
      'صلاحية اعتماد المستندات التي أنشأها المستخدم نفسه',
      'منع تعديل المستند المعتمد، والإلغاء بمسار واضح']},
    {'t':'التكلفة والتقييم','items':[
      'متوسط تكلفة يُحسب آليًا من أسعار الشراء في أذون الاستلام',
      'سعر الشراء في إذن الاستلام، ومتوسط التكلفة للقراءة في الصنف',
      'تقييم مخزون وأعمار أرصدة وتقارير تحت الحد الأدنى']},
    {'t':'التقارير','items':[
      '33 تقريرًا في 6 تصنيفات: أرصدة، حركات، مستندات، بيانات أساسية، ملخصات، تحليلات متقدمة',
      'فلاتر تُبنى لكل تقرير حسب أعمدته، وتصدير PDF وExcel وCSV',
      'قوالب تقارير محفوظة، وسجل تشغيل لكل تقرير',
      'صف إجماليات في نتائج التقارير، وربط الأرقام بكارت الصنف']},
    {'t':'الطباعة','items':[
      'A4 وA5، والافتراضي A5 طولي',
      'بيانات الشركة والشعار تُقرأ من شاشة الإعدادات',
      'معاينة قبل الطباعة بعرض الورقة']},
    {'t':'الأمان والصلاحيات','items':[
      'RBAC كامل بأدوار وصلاحيات، ونطاق مخازن لكل مستخدم',
      'جلسات وخروج إجباري، وسجل مراجعة لكل عملية',
      'أقفال مؤقتة وحظر دائم، وتغيير كلمة مرور إجباري']},
    {'t':'التشغيل','items':[
      'إقفال فترات، ووضع صيانة، ونسخ احتياطية يدوية وتلقائية',
      'بحث شامل بتطبيع عربي وبحث بالباركود',
      'دليل تشغيل عربي على لينكس وعلى ويندوز']},
  ],
  facts=[{'v':'164','k':'نقطة API'},{'v':'34','k':'جدول قاعدة بيانات'},{'v':'33','k':'تقرير PDF وExcel'},{'v':'191','k':'اختبار آلي'}],
  challenges=[
    {'t':'النسخ الاحتياطي على ويندوز','d':'النسخ والاستعادة كانا معتمدين على bash وgzip، وهذا غير متاح على سيرفر ويندوز. كُتب مسار تنفيذي ببايثون يعمل على النظامين.'},
    {'t':'متوسط التكلفة','d':'التكلفة المتوسطة تُحسب من أسعار الشراء في أذون الاستلام وتُقرأ للعرض في الصنف — لا تُعدَّل يدويًا، فالرقم في التقرير يطابق الحركة.'},
    {'t':'البحث بالعربي','d':'البحث الشامل يحتاج تطبيعًا للنص العربي (همزات وتاء مربوطة وألف مقصورة) ليجد الصنف كيفما كُتب.'},
    {'t':'ترحيلات قابلة للتكرار','d':'بذر الصلاحيات بـINSERT IGNORE حتى ينفَّذ الترحيل أكثر من مرة على قاعدة فيها بيانات دون أن يسقط.'},
    {'t':'التواريخ والفلاتر','d':'كل حقول التاريخ بنسق يوم/شهر/سنة، وشريط الفلاتر ظُبط على 1366 و1440 و1920.'},
  ],
  status={'state':'delivered','label':'مُسلَّم'},
  nextGroups=[],
 ),
 'en': dict(
  sub="Inventory and sales software where documents are approved, with 33 reports",
  objective="Warehouse and sales software for companies: warehouses, items and live balances, where every movement goes through a document (receipt, issue, transfer, return, count) with an approval path, and every number in every report comes from recorded stock movements rather than from arithmetic in the interface.",
  role="I built the whole system: the database, the backend, the interface, the reports, the tests, and the Linux and Windows deployment guides.",
  architecture=dict(
    text="FastAPI and MySQL in layers: routes for HTTP, services for business rules, models for data. Every document moves from draft to approved, and approval alone produces the stock movement and the ledger entry. Permissions are checked in the service, never in the interface, and each user's warehouse scope is computed per request.",
    layers=[
      {'t':'Interface','items':['Hand-written HTML, CSS and JS','Arabic RTL and a dark mode','Mobile-first, tuned for 1366 to 1920']},
      {'t':'Service','items':['FastAPI and SQLAlchemy','Document, report and permission services','Sessions, audit log and rate limits']},
      {'t':'Data and operations','items':['MySQL, 34 tables, Alembic migrations','Manual and scheduled backups','Deployment on Linux and Windows']},
    ]),
  groups=[
    {'t':'Inventory and operations','items':[
      'Hierarchical warehouses, parent and branches, with live balances per warehouse',
      'Items with categories, groups, flexible units and barcodes',
      'Receipts from suppliers, issues to many recipients, transfers between warehouses',
      'Returns to suppliers and from recipients; stock counts with automatic adjustments',
      'A full ledger for every movement, with the item card linked to its history']},
    {'t':'Documents and approval','items':[
      'Every document is an editable draft; approval is what moves balances',
      'The right to approve documents the user created themselves',
      'Approved documents cannot be edited; cancellation has its own path']},
    {'t':'Cost and valuation','items':[
      'Average cost computed automatically from purchase prices on receipts',
      'Purchase price on the receipt, average cost read-only on the item',
      'Stock valuation, balance ageing and below-minimum reports']},
    {'t':'Reports','items':[
      '33 reports in six categories: balances, movements, documents, master data, summaries, advanced analysis',
      'Filters built per report from its own columns; PDF, Excel and CSV export',
      'Saved report templates and a run history for every report',
      'A totals row in report results, with figures linked back to the item card']},
    {'t':'Printing','items':[
      'A4 and A5, with A5 portrait as the default',
      'Company details and logo read from the settings screen',
      'A print preview at paper width']},
    {'t':'Security and permissions','items':[
      'Full RBAC with roles and permissions, and a warehouse scope per user',
      'Sessions, forced sign-out, and an audit trail for every operation',
      'Temporary locks and permanent bans; a forced password change']},
    {'t':'Operations','items':[
      'Period close, maintenance mode, and manual and scheduled backups',
      'Global search with Arabic normalisation and barcode search',
      'Arabic deployment guides for Linux and Windows']},
  ],
  facts=[{'v':'164','k':'API endpoints'},{'v':'34','k':'database tables'},{'v':'33','k':'PDF and Excel reports'},{'v':'191','k':'automated tests'}],
  challenges=[
    {'t':'Backup on Windows','d':'Backup and restore depended on bash and gzip, which a Windows server does not have. The path was rewritten in Python so it runs on both systems.'},
    {'t':'Average cost','d':'Average cost is computed from purchase prices on receipts and read-only on the item, so the number in the report always matches the movement.'},
    {'t':'Arabic search','d':'Global search needed Arabic normalisation (hamza forms, taa marbuta, alef maqsura) so an item is found however it is typed.'},
    {'t':'Repeatable migrations','d':'Permission seeding uses INSERT IGNORE so a migration can run more than once on a database that already holds data.'},
    {'t':'Dates and filters','d':'Every date field is day/month/year, and the filter bar was tuned at 1366, 1440 and 1920.'},
  ],
  status={'state':'delivered','label':'Delivered'},
  nextGroups=[],
 ),
}

DAR = {
 'ar': dict(
  sub="نظام إدارة معمل تحاليل: مرضى ومواعيد ونتائج وفواتير",
  objective="نظام تشغيل كامل لمعمل تحاليل: حجز المرضى، والطلبات والعينات، وإدخال النتائج واعتمادها، والفواتير والتحصيل، والورديات والخزنة، والمخزون والمشتريات، والعمولات والتقارير، وبوابة للمريض وبوابة للطبيب المحوّل.",
  role="بنيت النظام بالكامل: قاعدة البيانات، والشاشات، والـAPI، والتقارير، وسكربت التشغيل والصيانة.",
  architecture=dict(
    text="تطبيق PHP وMySQL واحد بصلاحيات حسب الدور: مدير، استقبال، فني، طبيب محوّل، ومريض. كل شاشة تقرأ من خدمات مشتركة، والـAPI يخدم بوابة المريض والإشعارات، والتشغيل كله في سكربت واحد يقوم بالتثبيت والتحديث والنسخ الاحتياطي والاسترجاع وفحص الصحة.",
    layers=[
      {'t':'الواجهة','items':['شاشات PHP عربية RTL','بوابة مريض وبوابة طبيب محوّل','تخطيطات موبايل لشاشات النتائج']},
      {'t':'الخدمة','items':['PHP 8 وMySQL','صلاحيات حسب الدور على كل شاشة','API للإشعارات مع Firebase']},
      {'t':'البيانات والتشغيل','items':['MySQL و54 جدولًا وترحيلات','run.sh للتثبيت والتحديث والنسخ','خدمة systemd على السيرفر']},
    ]),
  groups=[
    {'t':'المرضى والحجوزات','items':[
      'ملف مريض وتسجيل وحجوزات ومواعيد، وزيارات منزلية',
      'مناطق تغطية وأسعار، وأطباء محوّلون وتخصصات',
      'لوحة تشغيل تعرض حجوزات اليوم وحالاتها']},
    {'t':'الطلبات والعينات والنتائج','items':[
      'طلب تحاليل وعينات وإدخال نتائج، وقيم مرجعية لكل تحليل',
      'اعتماد النتائج قبل ظهورها، وتقرير نتيجة قابل للطباعة',
      'رموز استعادة للمرضى فقط، بلا ظهور رموز الموظفين أو المدير']},
    {'t':'الفواتير والتحصيل','items':[
      'فواتير ومدفوعات وخصومات، وتحصيل من الاستقبال',
      'ورديات وخزنة وتسليم نقدية']},
    {'t':'المخزون والمشتريات','items':[
      'مخزون مستهلكات وموردون ومشتريات',
      'حدود دنيا وتنبيهات نقص']},
    {'t':'العمولات والتقارير','items':[
      'عمولات الأطباء المحوّلين وأساس حسابها من الإعدادات',
      'تقارير تشغيلية ومالية وتقارير مجدولة',
      'تصدير PDF من الشاشة مباشرة']},
    {'t':'البوابات','items':[
      'بوابة المريض: نتائجه ومواعيده وإشعاراته',
      'بوابة الطبيب المحوّل: نتائج مرضاه فقط',
      'إشعارات فورية عبر Firebase مع تسجيل الأجهزة']},
    {'t':'الأدوار والأمان','items':[
      'أدوار وصلاحيات لكل شاشة وكل عملية',
      'سجل تدقيق، وتحقق من المدخلات، وجلسات آمنة']},
    {'t':'التشغيل والتحديث','items':[
      'سكربت واحد: تثبيت، تحديث بلا مسح بيانات، نسخ احتياطي قبل التحديث، استرجاع، فحص صحة، تنظيف، سجلات',
      'خدمة systemd تبقى بعد إغلاق التيرمنال',
      'دليل نشر على أوبنتو ودليل تشغيل على ويندوز']},
  ],
  facts=[{'v':'83','k':'صفحة إدارة'},{'v':'19','k':'نقطة API'},{'v':'54','k':'جدول قاعدة بيانات'},{'v':'40.4','k':'ألف سطر PHP'}],
  challenges=[
    {'t':'رموز الاستعادة','d':'رموز استعادة كلمة المرور كانت تظهر لكل الموظفين. اتقفلت للمرضى فقط، ومفيش رمز موظف أو مدير يظهر للاستقبال.'},
    {'t':'رؤية النتائج','d':'النتيجة لا تظهر للمريض قبل اعتمادها، والطبيب المحوّل يرى مرضاه فقط — القرار في الخدمة لا في الشاشة.'},
    {'t':'إيقاف آمن للسيرفر','d':'سكربت التشغيل كان يقتل PID الـsubshell بدل PID السيرفر. اتصلح ليتأكد أن العملية هي السيرفر قبل أي إيقاف.'},
    {'t':'التحديث بلا فقد بيانات','d':'مسار التحديث بيعمل نسخة احتياطية تلقائية قبل أي ترحيل، وبيوقف لو فيه تعديلات محلية بدل ما يمسحها.'},
    {'t':'الموبايل في شاشات النتائج','d':'قيم النتائج والحجوزات كانت تتقطع على الموبايل؛ الصفوف بقت مرنة والتاريخ اتظبط في اللوحة وتقرير الطباعة.'},
  ],
  status={'state':'delivered','label':'مُسلَّم'},
  nextGroups=[],
 ),
 'en': dict(
  sub="A laboratory management system: patients, appointments, results and invoices",
  objective="A complete operating system for a medical laboratory: patient booking, orders and samples, result entry and approval, invoices and collection, shifts and cash, inventory and purchasing, commissions and reports, plus a patient portal and a referring-doctor portal.",
  role="I built the whole system: the database, the screens, the API, the reports, and the install and maintenance script.",
  architecture=dict(
    text="A single PHP and MySQL application with role-based access: manager, reception, technician, referring doctor and patient. Every screen reads from shared services, the API serves the patient portal and notifications, and operations live in one script that handles install, update, backup, restore and health checks.",
    layers=[
      {'t':'Interface','items':['Arabic RTL PHP screens','A patient portal and a referring-doctor portal','Mobile layouts for result screens']},
      {'t':'Service','items':['PHP 8 and MySQL','Role-based permissions on every screen','A notifications API with Firebase']},
      {'t':'Data and operations','items':['MySQL, 54 tables, migrations','run.sh for install, update and backup','A systemd service on the server']},
    ]),
  groups=[
    {'t':'Patients and appointments','items':[
      'Patient records, registration, bookings, appointments and home visits',
      'Coverage areas and pricing, referring doctors and specialties',
      "An operations dashboard for today's bookings and their states"]},
    {'t':'Orders, samples and results','items':[
      'Test orders, samples, result entry, and reference ranges per test',
      'Results are approved before they appear, with a printable result report',
      'Recovery codes for patients only — no staff or manager codes shown']},
    {'t':'Invoices and collection','items':[
      'Invoices, payments and discounts, collected at reception',
      'Shifts, cash drawer and cash handover']},
    {'t':'Inventory and purchasing','items':[
      'Consumables inventory, suppliers and purchases',
      'Minimum levels and low-stock alerts']},
    {'t':'Commissions and reports','items':[
      'Referring-doctor commissions, with the basis set in settings',
      'Operational and financial reports, and scheduled reports',
      'PDF export straight from the screen']},
    {'t':'Portals','items':[
      'Patient portal: results, appointments and notifications',
      "Referring-doctor portal: only their own patients' results",
      'Push notifications through Firebase, with device registration']},
    {'t':'Roles and security','items':[
      'Roles and permissions for every screen and every action',
      'Audit log, input validation and secure sessions']},
    {'t':'Operations and updates','items':[
      'One script: install, update without wiping data, backup before update, restore, health check, cleanup, logs',
      'A systemd service that survives closing the terminal',
      'An Ubuntu deployment guide and a Windows guide']},
  ],
  facts=[{'v':'83','k':'admin pages'},{'v':'19','k':'API endpoints'},{'v':'54','k':'database tables'},{'v':'40.4','k':'k lines of PHP'}],
  challenges=[
    {'t':'Recovery codes','d':'Password recovery codes were visible to every staff member. They are now patient-only, and no staff or manager code is shown at reception.'},
    {'t':'Result visibility','d':'A result does not appear to the patient before it is approved, and a referring doctor sees only their own patients — the rule lives in the service, not the screen.'},
    {'t':'Safe shutdown','d':'The run script used to kill the subshell PID instead of the server PID. It now confirms the process really is the server before stopping anything.'},
    {'t':'Updating without data loss','d':'The update path takes an automatic backup before any migration and stops rather than discarding local changes.'},
    {'t':'Mobile in result screens','d':'Result values and bookings were clipped on phones; rows are now flexible and the date order was fixed on the dashboard and the print report.'},
  ],
  status={'state':'delivered','label':'Delivered'},
  nextGroups=[],
 ),
}

STOCK = {
 'ar': dict(
  sub="نظام مخازن ومستودعات بـPHP وMySQL",
  objective="نظام مخازن عملي لشركة واحدة أو شبكة محلية: أصناف ومخازن وأرصدة، وأذون استلام وصرف وتحويل ومرتجعات، وجرد وتسويات، وصلاحيات لكل دور، وتقارير للطباعة والتصدير.",
  role="بنيت النظام وأعدت تنظيفه: الكود والإعدادات والصلاحيات والتقارير ودليل التشغيل.",
  architecture=dict(
    text="PHP 8 وMySQL بمعمارية MVC مبسطة: 23 كونترولر فوق خدمات ونواة مشتركة، والإعدادات كلها من ملف .env لا من الكود. النظام مصمم لشبكة محلية ويعمل على لينكس أو ويندوز.",
    layers=[
      {'t':'الواجهة','items':['صفحات ويب عربية RTL','متجاوبة للموبايل','تنقّل وصلاحيات حسب الدور']},
      {'t':'الخدمة','items':['PHP 8 و23 كونترولر','طبقة خدمات ونواة مشتركة','صلاحيات وأنواع أدوار']},
      {'t':'البيانات والتشغيل','items':['MySQL و28 جدولًا','إعدادات من .env','نسخ احتياطي بـmysqldump']},
    ]),
  groups=[
    {'t':'الأصناف والمخازن','items':['أصناف وتصنيفات ووحدات','مخازن متعددة وأرصدة لكل مخزن','طرق عرض أرصدة متعددة']},
    {'t':'الحركات','items':['إذن استلام من الموردين','إذن صرف لجهات','تحويل بين المخازن','مرتجعات','جرد وتسويات مخزنية']},
    {'t':'الصلاحيات','items':['أنواع صلاحيات وأدوار','تحقق على مستوى العملية','حساب أول مدير بتغيير كلمة مرور إجباري']},
    {'t':'التقارير','items':['تقارير أساسية للمخزون والحركات','تصدير للطباعة والملفات','سجل تدقيق']},
    {'t':'الأمان والنشر','items':['بيانات الاتصال من .env فقط، بلا مفاتيح في الكود','دليل تشغيل عربي على السيرفر','إعداد لشبكة محلية بقواعد أمان']},
  ],
  facts=[{'v':'28','k':'جدول قاعدة بيانات'},{'v':'52','k':'ملف PHP'},{'v':'34.5','k':'ألف سطر PHP'},{'v':'23','k':'كونترولر'}],
  challenges=[
    {'t':'أسرار داخل الكود','d':'كانت بيانات الاتصال بقاعدة البيانات مكتوبة في الكود. اتسحبت كلها إلى .env، والكود دلوقتي يقرأ منها فقط.'},
    {'t':'النسخ الاحتياطي','d':'أمر mysqldump كان بيفشل في بعض البيئات؛ اتصلح مع تحقق من سلامة الملف.'},
    {'t':'التشغيل بلا مفاجآت','d':'دليل عربي خطوة بخطوة للسيرفر: المتطلبات، الإعداد، الاستيراد، أباتشي، أول دخول، النسخ الاحتياطي، والتحديث.'},
  ],
  status={'state':'delivered','label':'مُسلَّم'},
  nextGroups=[],
 ),
 'en': dict(
  sub="Warehouse and inventory software in PHP and MySQL",
  objective="Practical warehouse software for a single company or a local network: items, warehouses and balances, receipts, issues, transfers and returns, stock counts and adjustments, permissions per role, and reports for printing and export.",
  role="I built the system and cleaned it up: the code, the configuration, permissions, reports and the deployment guide.",
  architecture=dict(
    text="PHP 8 and MySQL in a simple MVC shape: 23 controllers over shared services and a core, with all configuration read from a .env file rather than the code. It is built for a local network and runs on Linux or Windows.",
    layers=[
      {'t':'Interface','items':['Arabic RTL web pages','Responsive on phones','Navigation and permissions by role']},
      {'t':'Service','items':['PHP 8 and 23 controllers','A service layer and a shared core','Permissions and role types']},
      {'t':'Data and operations','items':['MySQL and 28 tables','Configuration from .env','Backups with mysqldump']},
    ]),
  groups=[
    {'t':'Items and warehouses','items':['Items, categories and units','Multiple warehouses with a balance per warehouse','Several balance views']},
    {'t':'Movements','items':['Goods receipt from suppliers','Goods issue to recipients','Transfers between warehouses','Returns','Stock counts and adjustments']},
    {'t':'Permissions','items':['Permission types and roles','Checks at the operation level','A first admin account with a forced password change']},
    {'t':'Reports','items':['Core inventory and movement reports','Print and file export','An audit trail']},
    {'t':'Security and deployment','items':['Connection details from .env only, no keys in code','An Arabic server deployment guide','LAN setup with security rules']},
  ],
  facts=[{'v':'28','k':'database tables'},{'v':'52','k':'PHP files'},{'v':'34.5','k':'k lines of PHP'},{'v':'23','k':'controllers'}],
  challenges=[
    {'t':'Secrets in the code','d':'Database credentials were written into the code. They were moved entirely to .env, and the code now reads them from there only.'},
    {'t':'Backups','d':'The mysqldump command failed in some environments; it was fixed and now verifies the resulting file.'},
    {'t':'Deployment without surprises','d':'A step-by-step Arabic guide for the server: requirements, configuration, import, Apache, first sign-in, backup and update.'},
  ],
  status={'state':'delivered','label':'Delivered'},
  nextGroups=[],
 ),
}

for path, lang in ((AR, 'ar'), (EN, 'en')):
    d = load(path)
    d['projectLabels'] = LABELS[lang]
    for slug, src in (('bsocial', BS), ('logistox', LOG), ('dar-analytics', DAR), ('stock-movement', STOCK)):
        it = next(i for i in d['work']['items'] if i['slug'] == slug)
        s = src[lang]
        for k in ('sub', 'objective', 'role', 'architecture', 'groups', 'facts', 'challenges', 'status', 'nextGroups'):
            it[k] = s[k]
        if 'note' in s:
            it['note'] = s['note']
        else:
            it.pop('note', None)
    d['hero']['stats'] = [
        {'v': 262, 'k': 'نقطة API' if lang == 'ar' else 'API endpoints'},
        {'v': 109, 'k': 'صفحة إدارة' if lang == 'ar' else 'admin screens'},
        {'v': 141, 'k': 'جدول قاعدة بيانات' if lang == 'ar' else 'database tables'},
    ]
    save(path, d)
    print(lang, 'ok', [(i['slug'], len(i.get('groups', [])), len(i.get('challenges', []))) for i in d['work']['items']])
