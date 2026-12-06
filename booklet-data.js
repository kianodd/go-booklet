/* داده کتابچه — ۱۰۰ نکته و ترفند گو، ساخته‌شده با tools/generate-tips-data.js از tools/tips-source.js — دستی ویرایش نکن */
window.BOOKLET = {
 "chapters": [
  {
   "id": 1,
   "title": "شروع و اصول اولیه"
  },
  {
   "id": 2,
   "title": "اسلایس و مپ"
  },
  {
   "id": 3,
   "title": "توابع و متدها"
  },
  {
   "id": 4,
   "title": "اینترفیس و استراکت"
  },
  {
   "id": 5,
   "title": "مدیریت خطا"
  },
  {
   "id": 6,
   "title": "هم‌روندی"
  },
  {
   "id": 7,
   "title": "ابزارها و پکیج‌ها"
  },
  {
   "id": 8,
   "title": "تست و بنچمارک"
  },
  {
   "id": 9,
   "title": "کارایی"
  },
  {
   "id": 10,
   "title": "ترفندهای پیشرفته"
  }
 ],
 "lessons": [
  {
   "id": 1,
   "ch": 1,
   "title": "مقدار صفر؛ متغیر همیشه آماده است",
   "level": "مبتدی",
   "text": "در Go لازم نیست هر متغیر را مقداردهی کنی؛ عددها صفر، رشته‌ها خالی، بولین‌ها false و اشاره‌گرها nil می‌گیرند. یعنی ساختاری که می‌سازی از اول در وضعیت معتبر است و به کانستراکتور اجباری نیاز نداری.",
   "code": "var n int\nvar s string\nvar ok bool\nvar p *User\nfmt.Println(n, s == \"\", ok, p == nil)",
   "tip": ""
  },
  {
   "id": 2,
   "ch": 1,
   "title": ":= فقط داخل تابع کار می‌کند",
   "level": "مبتدی",
   "text": "عملگر := فقط داخل بدنه تابع معتبر است و هم‌زمان نوع را حدس می‌زند و مقدار می‌دهد؛ بیرون تابع باید از var استفاده کنی. یک اشتباه رایج این است که در سطح پکیج := بنویسی و خطای کامپایل بگیری.",
   "code": "var version = \"1.0\"\nfunc main() {\n    name := \"go\"\n    count := 0\n    fmt.Println(version, name, count)\n}",
   "tip": ""
  },
  {
   "id": 3,
   "ch": 1,
   "title": "این مقدار را نمی‌خواهم _",
   "level": "مبتدی",
   "text": "کامپایلر Go به متغیر استفاده‌نشده گیر می‌دهد، اما گاهی مقداری را لازم نداری؛ مثل مقدار دوم یک تابع. در این مواقع آن را به _ بده تا هم خطا نگیری و هم به خواننده بگویی این مقدار عمداً ن…",
   "code": "func main() {\n    f, _ := os.Open(\"a.txt\")\n    defer f.Close()\n    _, err := f.Stat()\n    fmt.Println(err)\n}",
   "tip": ""
  },
  {
   "id": 4,
   "ch": 1,
   "title": "قبل از کامیت، gofmt بزن",
   "level": "مبتدی",
   "text": "ابزار gofmt قالب‌بندی کد را یکدست می‌کند؛ فاصله‌ها و تورفتگی‌ها را خودش درست می‌کند. اگر قبل از هر کامیت gofmt بزنی، سر سلیقه قالب‌بندی بحث نمی‌کنی و diffها هم فقط تغییر واقعی را نشان می‌دهند.",
   "code": "total := 0\nfor _, n := range []int{1, 2, 3} {\n    total += n\n}\nfmt.Println(total)",
   "tip": ""
  },
  {
   "id": 5,
   "ch": 1,
   "title": "if با مقداردهی کوتاه",
   "level": "مبتدی",
   "text": "در Go می‌توانی داخل if یک متغیر تعریف کنی که فقط همان‌جا زنده است؛ مثل if v, err := f(); err == nil. این کار محدوده متغیر را کوچک نگه می‌دارد و بعد از if دیگر به آن دسترسی نداری.",
   "code": "if n, err := strconv.Atoi(\"42\"); err == nil {\n    fmt.Println(n)\n} else {\n    fmt.Println(\"عدد نیست\")\n}",
   "tip": ""
  },
  {
   "id": 6,
   "ch": 1,
   "title": "switch بدون عبارت شرط",
   "level": "مبتدی",
   "text": "در Go لازم نیست switch حتماً یک مقدار داشته باشد؛ switch خالی مثل زنجیره if و else if عمل می‌کند. برای شرط‌های پیچیده خواناتر است، چون هر case یک شرط می‌نویسد و بعد از هر case break می‌شود.",
   "code": "switch {\ncase score >= 90:\n    fmt.Println(\"عالی\")\ncase score >= 70:\n    fmt.Println(\"خوب\")\n}",
   "tip": ""
  },
  {
   "id": 7,
   "ch": 1,
   "title": "iota؛ شمارنده ثابت‌ها",
   "level": "مبتدی",
   "text": "ثابت‌های پشت سر هم را با iota شماره‌گذاری کن؛ iota از صفر شروع می‌شود و در هر خط یک واحد زیاد می‌شود. این روش برای تعریف وضعیت‌ها، روزهای هفته یا سطح دسترسی عالی است و وقتی وسط لیست یک مورد اضافه…",
   "code": "const (\n    Sunday = iota\n    Monday\n    Tuesday\n    Wednesday\n)",
   "tip": ""
  },
  {
   "id": 8,
   "ch": 1,
   "title": "رشته را با + در حلقه نچسبان",
   "level": "مبتدی",
   "text": "رشته‌ها در Go تغییرناپذیرند؛ هر بار که با + دو رشته را به هم می‌چسبانی، یک رشته تازه ساخته می‌شود و این در حلقه خیلی کند است. به‌جاش از strings.Builder استفاده کن که بافر داخلی دارد و همه تکه‌…",
   "code": "var b strings.Builder\nfor _, w := range []string{\"a\", \"b\"} {\n    b.WriteString(w)\n}\nfmt.Println(b.String())",
   "tip": ""
  },
  {
   "id": 9,
   "ch": 1,
   "title": "نام بزرگ یعنی خروجی، کوچک یعنی داخلی",
   "level": "مبتدی",
   "text": "در Go دسترسی با حرف اول نام مشخص می‌شود؛ نامی که با حرف بزرگ شروع شود از پکیج‌های دیگر قابل دسترسی است و نام کوچک فقط داخل همان پکیج دیده می‌شود.",
   "code": "type User struct {\n    Name string // عمومی\n    age  int    // داخلی\n}\nfunc (u User) Hello() string {\n    return \"سلام \" + u.Name\n}",
   "tip": ""
  },
  {
   "id": 10,
   "ch": 1,
   "title": "کامنت بالای تابع، سند توست",
   "level": "مبتدی",
   "text": "کامنتی که بالای یک تابع یا نوع عمومی می‌نویسی، مستندات آن می‌شود و با go doc نمایش داده می‌شود. کامنت را با نام همان تابع شروع کن و در یک جمله بگو چه کار می‌کند و چه چیزی برمی‌گرداند.",
   "code": "// Sum دو عدد را جمع می‌کند\n// و حاصل را برمی‌گرداند.\nfunc Sum(a, b int) int {\n    return a + b\n}",
   "tip": ""
  },
  {
   "id": 11,
   "ch": 2,
   "title": "make با ظرفیت مشخص",
   "level": "مبتدی",
   "text": "وقتی از قبل می‌دانی اسلایس چند عنصر می‌گیرد، با make طول و ظرفیت را مشخص کن تا در append مدام حافظه تازه تخصیص ندهد. این کار در حلقه‌های بزرگ سرعت را حسابی بالا می‌برد و تخصیص‌های اضافی را کم می‌کند.",
   "code": "nums := make([]int, 0, 100)\nfor i := 0; i < 100; i++ {\n    nums = append(nums, i)\n}\nfmt.Println(len(nums), cap(nums))",
   "tip": ""
  },
  {
   "id": 12,
   "ch": 2,
   "title": "append ممکن است آرایه تازه بسازد",
   "level": "متوسط",
   "text": "وقتی به اسلایس append می‌کنی و ظرفیت تمام شود، Go یک آرایه بزرگ‌تر می‌سازد و همه عناصر را کپی می‌کند؛ اسلایس قدیمی همان آرایه قبلی را نشان می‌دهد. پس نتیجه append را همیشه در همان متغیر ذخیره کن و به اسلایس دیگری که از همان آرایه ساخته‌ای اعتماد نکن.",
   "code": "a := []int{1, 2, 3}\nb := append(a, 4)\na[0] = 99\nfmt.Println(a, b)",
   "tip": ""
  },
  {
   "id": 13,
   "ch": 2,
   "title": "کپی عمیق با copy",
   "level": "متوسط",
   "text": "برای اینکه دو اسلایس مستقل باشند، با copy یک نسخه جدا بساز؛ تخصیص ساده فقط یک هدر تازه می‌سازد و هر دو به یک آرایه اشاره می‌کنند. با copy تغییر یکی روی دیگری اثر نمی‌گذارد و خیالت از بابت اشترا…",
   "code": "src := []int{1, 2, 3}\ndst := make([]int, len(src))\ncopy(dst, src)\ndst[0] = 99\nfmt.Println(src, dst)",
   "tip": ""
  },
  {
   "id": 14,
   "ch": 2,
   "title": "برش با سقف ظرفیت",
   "level": "متوسط",
   "text": "عبارت s[low:high] فقط طول را تغییر می‌دهد ولی ظرفیت را از high به بعد حساب می‌کند؛ اگر می‌خواهی اسلایس برش‌خورده نتواند فراتر برود، از فرم سه‌قسمتی s[low:high:max] استفاده کن. این ترفند جلوی append تصادفی روی داده مشترک را می‌گیرد و از با…",
   "code": "s := []int{1, 2, 3, 4, 5}\nt := s[1:3:3]\nt = append(t, 99)\nfmt.Println(s, t)",
   "tip": ""
  },
  {
   "id": 15,
   "ch": 2,
   "title": "حذف عنصر از وسط اسلایس",
   "level": "متوسط",
   "text": "در Go تابعی برای حذف مستقیم عنصر از اسلایس نیست؛ ترفند استاندارد این است که دو تکه قبل و بعد از عنصر را با append به هم بچسبانی. ترتیب بقیه عناصر حفظ می‌شود و طول اسلایس یک واحد کم می‌شود. برای حذف سریع و بدون اهمیت ترتیب، عنصر آخر را جای آن بگذار.",
   "code": "s := []int{1, 2, 3, 4}\ni := 1\ns = append(s[:i], s[i+1:]...)\nfmt.Println(s)",
   "tip": ""
  },
  {
   "id": 16,
   "ch": 2,
   "title": "خواندن مپ با ok",
   "level": "مبتدی",
   "text": "وقتی کلیدی در مپ نیست، خواندن آن مقدار صفر برمی‌گرداند و خطایی نمی‌دهد؛ برای اینکه بفهمی کلید واقعاً وجود دارد یا نه، از فرم دوم با ok استفاده کن. این الگو مخصوصاً وقتی مقدار صفر یک مقدار…",
   "code": "m := map[string]int{\"a\": 1}\nv, ok := m[\"b\"]\nif !ok {\n    fmt.Println(\"کلید نیست\")\n}\nfmt.Println(v)",
   "tip": ""
  },
  {
   "id": 17,
   "ch": 2,
   "title": "مپ را با make بساز",
   "level": "مبتدی",
   "text": "مپ nil را می‌شود خواند ولی نمی‌شود در آن نوشت؛ نوشتن در مپ nil باعث panic می‌شود. پس قبل از نوشتن، مپ را با make یا با لیترال بساز. این اشتباه خیلی رایج است، به‌ویژه وقتی مپ فیلد یک stru…",
   "code": "m := make(map[string]int)\nm[\"a\"] = 1\nm[\"b\"] = 2\nm[\"c\"] = 3\nfmt.Println(len(m))",
   "tip": ""
  },
  {
   "id": 18,
   "ch": 2,
   "title": "مرتب‌سازی با sort.Slice",
   "level": "متوسط",
   "text": "برای مرتب کردن اسلایس از sort.Slice استفاده کن و شرط مقایسه را به‌صورت یک تابع کوچک بنویس؛ نیازی نیست اینترفیس sort.Interface را پیاده کنی. این روش برای مرتب کردن بر اساس چند فیلد هم عالی است؛",
   "code": "users := []User{{\"a\", 2}, {\"b\", 1}}\nsort.Slice(users, func(i, j int) bool {\n    return users[i].Age < users[j].Age\n})\nfmt.Println(users)",
   "tip": ""
  },
  {
   "id": 19,
   "ch": 2,
   "title": "اسلایس nil با خالی فرق دارد",
   "level": "متوسط",
   "text": "اسلایس nil طول و ظرفیت صفر دارد، ولی با اسلایس خالی که آرایه‌ای تهی پشتش است فرق می‌کند؛ هر دو را می‌شود خواند و append کرد. در JSON، اسلایس nil به null تبدیل می‌شود و اسلایس خالی به [].",
   "code": "var a []int\nb := []int{}\nfmt.Println(a == nil, b == nil)\nfmt.Println(len(a), len(b))\ndata, _ := json.Marshal(b)",
   "tip": ""
  },
  {
   "id": 20,
   "ch": 2,
   "title": "آرایه را با [:] اسلایس کن",
   "level": "مبتدی",
   "text": "آرایه در Go مقدار است و موقع پاس دادن کپی می‌شود، ولی اگر با [:] به اسلایس تبدیلش کنی، دیگر کپی نمی‌شود و همان حافظه شریک می‌شود. تغییر از طریق اسلایس روی آرایه اصلی هم اثر می‌گذارد.",
   "code": "arr := [3]int{1, 2, 3}\ns := arr[:]\ns[0] = 99\nfmt.Println(arr, s)\nfmt.Println(len(s), cap(s))",
   "tip": ""
  },
  {
   "id": 21,
   "ch": 3,
   "title": "مقدار برگشتی نام‌دار",
   "level": "متوسط",
   "text": "می‌توانی مقدارهای برگشتی تابع را نام‌گذاری کنی تا هم نقش هر کدام روشن باشد و هم با return خالی برگردند. این سبک برای توابعی که چند مقدار برمی‌گردانند خیلی خواناست. اما مراقب باش؛",
   "code": "func divide(a, b int) (q, r int) {\n    q = a / b\n    r = a % b\n    return\n}",
   "tip": ""
  },
  {
   "id": 22,
   "ch": 3,
   "title": "defer؛ آخرش را اول بنویس",
   "level": "متوسط",
   "text": "با defer می‌توانی آزادسازی منبع را همان‌جایی بنویسی که منبع را می‌گیری؛ مثل بستن فایل بلافاصله بعد از باز کردنش. deferها موقع بازگشت تابع و به ترتیب برعکس اجرا می‌شوند. این عادت جلوی فراموش کر…",
   "code": "f, err := os.Open(\"a.txt\")\nif err != nil {\n    return err\n}\ndefer f.Close()\nfmt.Println(\"خوانده شد\")",
   "tip": ""
  },
  {
   "id": 23,
   "ch": 3,
   "title": "تابع با آرگومان متغیر",
   "level": "مبتدی",
   "text": "با ...T می‌توانی تابعی بنویسی که هر تعداد آرگومان بگیرد؛ داخل تابع آن آرگومان‌ها یک اسلایس می‌شوند. این الگو برای تابع‌هایی مثل جمع یا چاپ عالی است و اگر یک اسلایس داری، با ... همان را به تابع بده.",
   "code": "func sum(nums ...int) int {\n    t := 0\n    for _, n := range nums { t += n }\n    return t\n}",
   "tip": ""
  },
  {
   "id": 24,
   "ch": 3,
   "title": "تابع هم یک مقدار است",
   "level": "متوسط",
   "text": "در Go تابع را می‌توانی در متغیر ذخیره کنی، به تابع دیگر بدهی یا از تابع برگردانی؛ یعنی تابع‌ها شهروند درجه یک‌اند. با آن رفتار را به‌صورت پارامتر پاس می‌دهی؛ مثل مرتب‌سازی یا اعتبارسنجی.",
   "code": "apply := func(x int) int {\n    return x * 2\n}\nfmt.Println(apply(21))\nfmt.Println(apply(10))",
   "tip": ""
  },
  {
   "id": 25,
   "ch": 3,
   "title": "متغیر حلقه در closure",
   "level": "پیشرفته",
   "text": "قبل از Go 1.22 متغیر حلقه در همه تکرارها یکی بود و اگر داخل goroutine از آن استفاده می‌کردی، همه مقدار آخر را می‌دیدند؛ راه‌حلش کپی متغیر داخل حلقه بود. از نسخه 1.",
   "code": "for _, v := range []int{1, 2, 3} {\n    v := v\n    go func() {\n        fmt.Println(v)\n    }()\n}",
   "tip": ""
  },
  {
   "id": 26,
   "ch": 3,
   "title": "گیرنده مقداری یا اشاره‌گر",
   "level": "متوسط",
   "text": "اگر متد روی گیرنده مقداری تعریف شود، با کپی struct کار می‌کند و تغییرش بیرون دیده نمی‌شود؛ با گیرنده اشاره‌گر، همان نمونه اصلی تغییر می‌کند. اگر متد چیزی را تغییر می‌دهد یا struct بزرگ…",
   "code": "func (u *User) SetName(n string) {\n    u.Name = n\n}\nfunc (u User) Hello() string {\n    return \"سلام \" + u.Name\n}",
   "tip": ""
  },
  {
   "id": 27,
   "ch": 3,
   "title": "تابع بازگشتی را ساده نگه دار",
   "level": "متوسط",
   "text": "بازگشت برای مسائلی مثل پیمایش درخت یا محاسبه فاکتوریل طبیعی است، اما هر بازگشت باید یک شرط توقف داشته باشد تا بی‌نهایت ادامه پیدا نکند. اگر عمق بازگشت زیاد می‌شود، به‌جاش از حلقه و پ…",
   "code": "func fact(n int) int {\n    if n <= 1 {\n        return 1\n    }\n    return n * fact(n-1)\n}",
   "tip": ""
  },
  {
   "id": 28,
   "ch": 3,
   "title": "یک تابع، چند مقدار برگشتی",
   "level": "مبتدی",
   "text": "در Go یک تابع می‌تواند چند مقدار برگرداند؛ معمولاً نتیجه را همراه با خطا برمی‌گرداند، مثل value, err := f(). این الگو جای exception را می‌گیرد و خطا همان‌جا بررسی می‌شود. ترتیب برگشتی‌ها ثابت بماند.",
   "code": "func parse(s string) (int, error) {\n    n, err := strconv.Atoi(s)\n    if err != nil { return 0, err }\n    if n < 0 { return 0, strconv.ErrSyntax }\n    return n, nil\n}",
   "tip": ""
  },
  {
   "id": 29,
   "ch": 3,
   "title": "تابع ورودی بگیر، رفتار عوض کن",
   "level": "متوسط",
   "text": "به‌جای اینکه برای هر حالت یک تابع جدا بنویسی، تابع را طوری طراحی کن که یک تابع دیگر را ورودی بگیرد و رفتارش را عوض کند؛",
   "code": "func filter(xs []int, ok func(int) bool) []int {\n    var out []int\n    for _, x := range xs {\n        if ok(x) { out = append(out, x) }\n    }\n    return out\n}",
   "tip": ""
  },
  {
   "id": 30,
   "ch": 3,
   "title": "return زودهنگام؛ تودرتویی کمتر",
   "level": "مبتدی",
   "text": "به‌جای اینکه کل منطق تابع را داخل if بزرگ بپیچی، اول حالت‌های خطا و ورودی نامعتبر را بررسی کن و زود برگرد؛ بقیه کد بدون تورفتگی اضاف…",
   "code": "func process(n int) error {\n    if n < 0 {\n        return errors.New(\"منفی نباشد\")\n    }\n    fmt.Println(n)\n    return nil\n}",
   "tip": ""
  },
  {
   "id": 31,
   "ch": 4,
   "title": "اینترفیس را کوچک نگه دار",
   "level": "متوسط",
   "text": "اینترفیس خوب معمولاً یک یا دو متد دارد؛ مثل io.Reader با یک متد Read. هر چه اینترفیس کوچک‌تر باشد، پیاده کردنش راحت‌تر است و جای بیشتری برای استفاده دارد. هر چه اینترفیس بزرگ‌تر باشد،…",
   "code": "type Reader interface {\n    Read(p []byte) (n int, err error)\n}\ntype Writer interface {\n    Write(p []byte) (n int, err error)\n}",
   "tip": ""
  },
  {
   "id": 32,
   "ch": 4,
   "title": "assert با ok؛ panic نکن",
   "level": "متوسط",
   "text": "وقتی یک مقدار اینترفیس را به نوع مشخص تبدیل می‌کنی، همیشه از فرم دوم با ok استفاده کن تا اگر نوع درست نبود panic نگیرد. این الگو مخصوصاً وقتی داده از بیرون می‌آید یا از JSON خوانده شده، خیلی مهم است.",
   "code": "var v any = \"سلام\"\ns, ok := v.(string)\nif ok {\n    fmt.Println(s)\n}",
   "tip": ""
  },
  {
   "id": 33,
   "ch": 4,
   "title": "type switch برای چند نوع",
   "level": "متوسط",
   "text": "وقتی یک مقدار می‌تواند چند نوع باشد، به‌جای زنجیره if با assert، از type switch استفاده کن؛ در هر case متغیر همان نوع مشخص را دارد. این سبک خواناتر است و کامپایلر هم کمکت می‌کند همه حالت‌ها را ببینی.",
   "code": "func show(v any) {\n    switch x := v.(type) {\n    case int:\n        fmt.Println(x)\n    }\n}",
   "tip": ""
  },
  {
   "id": 34,
   "ch": 4,
   "title": "جاسازی struct؛ ترکیب به‌جای ارث‌بری",
   "level": "متوسط",
   "text": "در Go ارث‌بری نیست، ولی می‌توانی یک struct را داخل struct دیگر جاسازی کنی تا فیلدها و متدهایش را به ارث ببرد. این ترکیب انعطاف بیشتری…",
   "code": "type Base struct {\n    ID int\n}\ntype User struct {\n    Base\n    Name string\n}",
   "tip": ""
  },
  {
   "id": 35,
   "ch": 4,
   "title": "تگ struct برای JSON",
   "level": "مبتدی",
   "text": "با تگ‌های struct می‌گویی هر فیلد در JSON چه نامی داشته باشد؛ مثل `json:\"name\"`. اگر فیلدی را نمی‌خواهی در خروجی باشد، تگ `-` بگذار و اگر می‌خواهی مقدار صفر حذف شود، `,omitempty` اضافه کن.",
   "code": "type User struct {\n    Name  string `json:\"name\"`\n    Age   int    `json:\"age,omitempty\"`\n    Pass  string `json:\"-\"`\n}\ndata, _ := json.Marshal(User{\"علی\", 30})",
   "tip": ""
  },
  {
   "id": 36,
   "ch": 4,
   "title": "String()؛ چاپ زیبای نوع خودت",
   "level": "مبتدی",
   "text": "اگر برای نوع خودت متد String() string تعریف کنی، fmt موقع چاپ از آن استفاده می‌کند و خروجی خوانا می‌شود. این ترفند برای خطاها، وضعیت‌ها و شناسه‌ها خیلی مفید است و دیباگ را راحت‌تر می‌کند.",
   "code": "func (u User) String() string {\n    return fmt.Sprintf(\"%s (%d)\", u.Name, u.Age)\n}\nfunc main() {\n    fmt.Println(User{\"علی\", 30})\n}",
   "tip": ""
  },
  {
   "id": 37,
   "ch": 4,
   "title": "struct قابل مقایسه؛ کلید مپ",
   "level": "پیشرفته",
   "text": "اگر همه فیلدهای یک struct قابل مقایسه باشند، خود struct هم قابل مقایسه است و می‌شود آن را کلید مپ کرد؛ مثل مختصات. اما اگر حتی یک فیلد اسلا…",
   "code": "type Point struct {\n    X, Y int\n}\nm := map[Point]string{\n    {1, 2}: \"آ\",\n}\nfmt.Println(m[Point{1, 2}])",
   "tip": ""
  },
  {
   "id": 38,
   "ch": 4,
   "title": "any یعنی هر نوعی",
   "level": "مبتدی",
   "text": "نوع any همان interface{} خالی است و هر مقداری را می‌پذیرد؛ برای داده‌های عمومی مثل JSON یا تابع‌های کمکی مناسب است. اما چون نوع مشخص نیست، موقع استفاده باید assert کنی و اگر اشتباه کنی panic می‌گیری.",
   "code": "func printAny(v any) {\n    fmt.Println(v)\n}\nprintAny(42)\nprintAny(\"سلام\")",
   "tip": ""
  },
  {
   "id": 39,
   "ch": 4,
   "title": "متد روی نوع خودت، نه روی دیگری",
   "level": "متوسط",
   "text": "در Go می‌توانی برای نوع‌هایی که در همان پکیج تعریف کرده‌ای متد بنویسی؛ برای نوع پکیج دیگر، نوع تازه تعریف کن. این قانون جلوی تغییر رفتار نوع‌های دیگ…",
   "code": "type MyInt int\nfunc (m MyInt) Double() MyInt {\n    return m * 2\n}\nfunc main() {\n    fmt.Println(MyInt(21).Double())\n}",
   "tip": ""
  },
  {
   "id": 40,
   "ch": 4,
   "title": "اینترفیس را مصرف‌کننده تعریف کند",
   "level": "پیشرفته",
   "text": "اینترفیس را همان پکیجی تعریف کن که از آن استفاده می‌کند، نه پکیجی که پیاده‌اش می‌کند؛ چون مصرف‌کننده می‌داند به چه متدهایی نیاز دارد. این اصل اینترفیس‌ها را کوچک می‌کند و وابستگی‌ها را یک‌طرفه می‌کند.",
   "code": "type Storer interface {\n    Save(id string, data []byte) error\n    Load(id string) ([]byte, error)\n}\nfunc process(s Storer) { s.Save(\"1\", nil) }",
   "tip": ""
  },
  {
   "id": 41,
   "ch": 5,
   "title": "خطا را با %w بپیچ",
   "level": "متوسط",
   "text": "وقتی خطا را از لایه پایین‌تر به بالا برمی‌گردانی، با fmt.Errorf و %w آن را بپیچ تا هم پیام تازه اضافه شود و هم خطای اصلی با errors.",
   "code": "func load() error {\n    _, err := os.ReadFile(\"a.txt\")\n    if err != nil {\n        return fmt.Errorf(\"خواندن فایل: %w\", err)\n    }\n    return nil\n}",
   "tip": ""
  },
  {
   "id": 42,
   "ch": 5,
   "title": "errors.Is؛ مقایسه درست خطا",
   "level": "متوسط",
   "text": "برای مقایسه خطا هرگز از == استفاده نکن، چون خطاها ممکن است پیچیده شده باشند؛ به‌جاش errors.Is را به کار ببر که زنجیره %w را هم بررسی می‌کند. این تابع برای خطاهای شاخص مثل ErrNotFound…",
   "code": "if errors.Is(err, os.ErrNotExist) {\n    fmt.Println(\"فایل نیست\")\n} else if err != nil {\n    fmt.Println(err)\n}",
   "tip": ""
  },
  {
   "id": 43,
   "ch": 5,
   "title": "errors.As؛ گرفتن نوع خطا",
   "level": "پیشرفته",
   "text": "وقتی خطا یک نوع خاص با اطلاعات اضافه است، با errors.As آن را از زنجیره بیرون بکش؛ مثل گرفتن *os.PathError برای فهمیدن مسیر فایل. این تابع به‌جای اینکه فقط بگوید خطا رخ داده، جزئیاتش را هم به تو می‌دهد. ترکیب Is و As همه نیازهای مدیریت…",
   "code": "var pe *os.PathError\nif errors.As(err, &pe) {\n    fmt.Println(\"مسیر:\", pe.Path)\n}",
   "tip": ""
  },
  {
   "id": 44,
   "ch": 5,
   "title": "panic فقط برای غیرممکن‌ها",
   "level": "متوسط",
   "text": "panic برای خطاهایی است که برنامه‌نویس مطمئن است نباید رخ دهند، مثل خطای برنامه‌نویسی؛ برای خطاهای زمان اجرا مثل نبود فایل یا قطع شبکه، error برگردان. اگر panic مهار نشود، کل برنامه می‌میرد.",
   "code": "n, err := strconv.Atoi(s)\nif err != nil {\n    panic(err)\n}\nfmt.Println(\"عدد:\", n)\nfmt.Println(\"برنامه ادامه دارد\")",
   "tip": ""
  },
  {
   "id": 45,
   "ch": 5,
   "title": "recover در defer",
   "level": "پیشرفته",
   "text": "اگر جایی مجبوری panic را مهار کنی، در یک defer تابع recover را صدا بزن؛ recover فقط وقتی داخل defer باشد کار می‌کند و panic را متوقف می‌کند. این ترفند معمولاً در سرورهای HTTP لازم است تا یک pan…",
   "code": "defer func() {\n    if r := recover(); r != nil {\n        fmt.Println(\"نجات:\", r)\n    }\n}()",
   "tip": ""
  },
  {
   "id": 46,
   "ch": 5,
   "title": "خطا را هیچ‌وقت قورت نده",
   "level": "مبتدی",
   "text": "نادیده گرفتن خطا با _ یکی از رایج‌ترین باگ‌هاست؛ خطایی که بررسی نشود، بعداً در جایی به شکل عجیب سر باز می‌کند. حتی اگر فکر می‌کنی خطا مهم نیست، حداقل آن را لاگ کن یا یک کامنت بنویس که چرا ن…",
   "code": "f, err := os.Open(\"a.txt\")\nif err != nil {\n    log.Fatal(err)\n}\ndefer f.Close()",
   "tip": ""
  },
  {
   "id": 47,
   "ch": 5,
   "title": "خطاهای شاخص؛ sentinel errors",
   "level": "متوسط",
   "text": "برای خطاهایی که فراخواننده باید تشخیصشان بدهد، یک متغیر عمومی با errors.New تعریف کن؛ مثل ErrNotFound. بعد هر جای برنامه که همان وضعیت رخ داد، همان خطا را برگردان و فراخواننده با errors.Is آن را تشخیص می‌دهد. این روش از مقایسه رشته خط…",
   "code": "var ErrNotFound = errors.New(\"یافت نشد\")\nfunc get(id string) error {\n    return ErrNotFound\n}",
   "tip": ""
  },
  {
   "id": 48,
   "ch": 5,
   "title": "خطای سفارشی با اطلاعات",
   "level": "پیشرفته",
   "text": "گاهی فقط یک رشته برای خطا کافی نیست؛ یک struct خطای سفارشی بساز که کد و پیام را نگه دارد و متد Error() را پیاده کند.",
   "code": "type AppError struct {\n    Code int\n    Msg  string\n}\nfunc (e *AppError) Error() string {\n    return e.Msg\n}",
   "tip": ""
  },
  {
   "id": 49,
   "ch": 5,
   "title": "خطای بستن فایل را هم ببین",
   "level": "متوسط",
   "text": "بستن فایل یا اتصال هم می‌تواند خطا بدهد، مخصوصاً موقع نوشتن که داده در بافر مانده است؛ پس خطای Close را نادیده نگیر و آن را برگردان.",
   "code": "func write(f *os.File) error {\n    _, err := f.WriteString(\"x\")\n    if err != nil {\n        return err\n    }\n    return f.Close()\n}",
   "tip": ""
  },
  {
   "id": 50,
   "ch": 5,
   "title": "errors.Join؛ چند خطا با هم",
   "level": "متوسط",
   "text": "وقتی چند عملیات ممکن است هم‌زمان خطا بدهند، مثل بستن چند منبع یا اعتبارسنجی چند فیلد، با errors.Join همه خطاها را در یک خطا جمع کن. فراخواننده با errors.Is و errors.",
   "code": "var errs []error\nerrs = append(errs, err1, err2)\nif err := errors.Join(errs...); err != nil {\n    fmt.Println(err)\n}",
   "tip": ""
  },
  {
   "id": 51,
   "ch": 6,
   "title": "goroutine خیلی سبک است",
   "level": "مبتدی",
   "text": "هر goroutine فقط چند کیلوبایت حافظه می‌گیرد و Go هزاران تای آن‌ها را روی چند نخ سیستم‌عامل زمان‌بندی می‌کند؛ پس نترس از ساختن زیاد. اما goroutine بی‌صاحب و بدون راه خروج، حافظه را نشت می‌دهد. همیشه یک راه برای تمام شدنشان طراحی کن؛",
   "code": "go func() {\n    fmt.Println(\"سلام از goroutine\")\n}()\ntime.Sleep(time.Second)",
   "tip": ""
  },
  {
   "id": 52,
   "ch": 6,
   "title": "کانال؛ پیام بده، حافظه شریک نکن",
   "level": "مبتدی",
   "text": "شعار Go این است: برای ارتباط، حافظه را شریک نکن؛ پیام بده. کانال داده را بین goroutineها منتقل می‌کند. کانال بدون بافر تا وقتی گیرنده آماده نباشد فرستنده را نگه می‌دارد و کانال بافردار تا پر شد…",
   "code": "ch := make(chan int)\ngo func() {\n    ch <- 42\n}()\nfmt.Println(<-ch)",
   "tip": ""
  },
  {
   "id": 53,
   "ch": 6,
   "title": "select با تایم‌اوت",
   "level": "متوسط",
   "text": "با select می‌توانی هم‌زمان روی چند کانال منتظر بمانی و با time.After یک مهلت هم اضافه کنی؛ اگر هیچ‌کدام تا مهلت نرسید، مسیر timeout اجرا می‌شود. این الگو برای فراخوانی شبکه حیاتی است و جلوی قفل شد…",
   "code": "select {\ncase v := <-ch:\n    fmt.Println(v)\ncase <-time.After(time.Second):\n    fmt.Println(\"تایم‌اوت\")\n}",
   "tip": ""
  },
  {
   "id": 54,
   "ch": 6,
   "title": "context؛ لغو دسته‌جمعی",
   "level": "متوسط",
   "text": "وقتی یک درخواست لغو می‌شود، باید همه goroutineهای آن هم متوقف شوند؛ context پیام لغو را می‌رساند. با WithTimeout یا WithCancel یک context بساز و آن را به تابع‌ها بده؛ هر تابع با گوش دادن به Done…",
   "code": "ctx := context.Background()\nctx, cancel := context.WithTimeout(ctx, time.Second)\ndefer cancel()\n<-ctx.Done()\nfmt.Println(ctx.Err())",
   "tip": ""
  },
  {
   "id": 55,
   "ch": 6,
   "title": "WaitGroup؛ صبر برای همه",
   "level": "مبتدی",
   "text": "برای اینکه main صبر کند تا همه goroutineها تمام کنند، از sync.WaitGroup استفاده کن؛ قبل از هر goroutine یک Add بزن و آخر هر کدام Done صدا کن. در main با Wait منتظر همه بمان؛ Add را قبل از go بنویس.",
   "code": "var wg sync.WaitGroup\nwg.Add(1)\ngo func() { defer wg.Done() }()\nwg.Wait()\n// هر goroutine باید یک بار Done صدا بزند",
   "tip": ""
  },
  {
   "id": 56,
   "ch": 6,
   "title": "Mutex با defer Unlock",
   "level": "متوسط",
   "text": "وقتی چند goroutine به یک متغیر مشترک دسترسی دارند، با sync.Mutex جلوی race را بگیر؛ Lock را بگیر و defer Unlock را بنویس تا در هر مسیری آزاد شود. فراموش کردن Unlock یعنی قفل دائمی و هنگ کردن برنامه.",
   "code": "func inc() {\n    mu.Lock()\n    defer mu.Unlock()\n    count++\n}",
   "tip": ""
  },
  {
   "id": 57,
   "ch": 6,
   "title": "sync.Once؛ فقط یک‌بار",
   "level": "متوسط",
   "text": "اگر کاری باید دقیقاً یک‌بار انجام شود، مثل مقداردهی یک منبع مشترک یا خواندن پیکربندی، از sync.Once استفاده کن؛ حتی اگر صد goroutine هم‌زمان آن را صدا بزنند، فقط یکی اجرا می‌شود و بقیه صبر می‌کنند.",
   "code": "func main() {\n    var once sync.Once\n    once.Do(func() {\n        fmt.Println(\"یک‌بار\")\n    })\n}",
   "tip": ""
  },
  {
   "id": 58,
   "ch": 6,
   "title": "errgroup؛ خطای goroutineها",
   "level": "پیشرفته",
   "text": "وقتی چند goroutine موازی داری و می‌خواهی اولین خطا را بگیری و بقیه را لغو کنی، از golang.org/x/sync/errgroup استفاده کن؛ هر goroutine را با Go اضافه می‌کنی و Wait اولین خطا را برمی‌گرداند.",
   "code": "g, _ := errgroup.WithContext(context.Background())\ng.Go(func() error { return nil })\nif err := g.Wait(); err != nil {\n    fmt.Println(err)\n}",
   "tip": ""
  },
  {
   "id": 59,
   "ch": 6,
   "title": "کانال را فقط فرستنده ببند",
   "level": "متوسط",
   "text": "بستن کانال یعنی دیگر داده‌ای نمی‌آید؛ فقط فرستنده حق بستن دارد و بستن از طرف گیرنده یا دوبار بستن panic می‌دهد. گیرنده با فرم دوم v, ok := <-ch می‌فهمد کانال بسته شده است. اگر چند فرستنده داری، بست…",
   "code": "ch := make(chan int)\ngo func() { ch <- 1; close(ch) }()\nfor v := range ch {\n    fmt.Println(v)\n}",
   "tip": ""
  },
  {
   "id": 60,
   "ch": 6,
   "title": "race detector؛ مسابقه را بگیر",
   "level": "متوسط",
   "text": "با go test -race یا go run -race می‌توانی race condition را پیدا کنی؛ این ابزار دسترسی‌های هم‌زمان به حافظه مشترک را ردیابی می‌کند. raceها از آن باگ‌هایی‌اند که گاهی اتفاق می‌افتند، پس تست معمول…",
   "code": "var count int\nfunc main() {\n    go func() { count++ }()\n    fmt.Println(count)\n}",
   "tip": ""
  },
  {
   "id": 61,
   "ch": 7,
   "title": "go vet؛ خطای منطقی را بگیر",
   "level": "متوسط",
   "text": "ابزار go vet کد را از نظر اشتباه‌های منطقی بررسی می‌کند؛ مثل Printf با آرگومان اشتباه یا قفل کپی‌شده. کامپایلر این بررسی‌ها را انجام نمی‌دهد، ولی vet می‌گیرد. قبل از کامیت go vet بزن.",
   "code": "func main() {\n    fmt.Printf(\"%d\", \"رشته\") // vet هشدار می‌دهد\n    fmt.Println(\"بررسی شد\")\n    fmt.Printf(\"%s\", 42) // این هم هشدار دارد\n}",
   "tip": ""
  },
  {
   "id": 62,
   "ch": 7,
   "title": "go mod tidy؛ وابستگی تمیز",
   "level": "مبتدی",
   "text": "بعد از اضافه یا حذف کردن یک پکیج، go mod tidy را بزن تا go.mod و go.sum همان وابستگی‌هایی را داشته باشند که کد استفاده می‌کند. این کار وابستگی‌های اضافه را حذف و کمبودها را اضافه می‌کند.",
   "code": "// $ go mod tidy\n// $ go mod verify\nfunc main() {\n    fmt.Println(\"وابستگی‌ها تمیز است\")\n}",
   "tip": ""
  },
  {
   "id": 63,
   "ch": 7,
   "title": "build tags؛ کد شرطی",
   "level": "پیشرفته",
   "text": "با build tags می‌توانی فایلی را فقط برای یک سیستم‌عامل یا شرایط خاص کامپایل کنی؛ مثل کد مخصوص ویندوز یا نسخه دیباگ. تگ را در خط اول فایل با //go:build بنویس و شرایط را مشخص کن.",
   "code": "//go:build linux\npackage main\nimport \"fmt\"\nfunc main() {\n    fmt.Println(\"فقط لینوکس\")\n}",
   "tip": ""
  },
  {
   "id": 64,
   "ch": 7,
   "title": "embed؛ فایل داخل باینری",
   "level": "متوسط",
   "text": "با //go:embed می‌توانی فایل‌هایی مثل قالب HTML یا پیکربندی را داخل باینری بگذاری تا موقع اجرا به فایل جدا نیاز نباشد. کافی است یک متغیر از نوع embed.FS یا string تعریف کنی و تگ را بالایش بنویسی.",
   "code": "//go:embed hello.txt\nvar text string\nfunc main() {\n    fmt.Println(text)\n}",
   "tip": ""
  },
  {
   "id": 65,
   "ch": 7,
   "title": "go build با خروجی مشخص",
   "level": "مبتدی",
   "text": "با go build -o می‌توانی نام و مسیر فایل اجرایی را مشخص کنی؛ مثل go build -o app . این کار مخصوصاً وقتی چند برنامه در یک مخزن داری یا می‌خواهی خروجی را در پوشه bin بگذاری، خیلی تمیز است.",
   "code": "// $ go build -o app .\n// $ ./app\nfunc main() {\n    fmt.Println(\"ساخته شد\")\n}",
   "tip": ""
  },
  {
   "id": 66,
   "ch": 7,
   "title": "pprof؛ پروفایل بگیر",
   "level": "پیشرفته",
   "text": "وقتی برنامه کند است، حدس نزن؛ با net/http/pprof پروفایل بگیر و ببین وقت واقعاً کجا می‌رود. کافی است پکیج را ایمپورت کنی تا روی localhost:6060 در دسترس باشد. پروفایل CPU و حافظه دقیقاً نش…",
   "code": "import _ \"net/http/pprof\"\nimport \"net/http\"\nfunc main() {\n    go http.ListenAndServe(\":6060\", nil)\n    fmt.Println(\"سرور آماده است\")\n}",
   "tip": ""
  },
  {
   "id": 67,
   "ch": 7,
   "title": "go doc؛ مستندات در ترمینال",
   "level": "مبتدی",
   "text": "به‌جای باز کردن مرورگر، با go doc مستندات هر پکیج یا تابع را در ترمینال ببین؛ مثل go doc fmt.Println. این ابزار امضای تابع، توضیحات و مثال‌ها را نشان می‌دهد و موقع کدنویسی خیلی سریع است.",
   "code": "// $ go doc fmt.Println\n// $ go doc strings.Builder\n// $ go doc -all strings\nfunc main() {\n    fmt.Println(\"مستندات آماده است\")\n}",
   "tip": ""
  },
  {
   "id": 68,
   "ch": 7,
   "title": "نسخه‌بندی با go.mod",
   "level": "متوسط",
   "text": "فایل go.mod نسخه Go و وابستگی‌های پروژه را مشخص می‌کند و با go get می‌توانی نسخه یک پکیج را عوض کنی؛ مثل go get example.com/pkg@v1.2.0. وقتی نسخه را ثابت نگه می‌داری، build در همه ما…",
   "code": "// $ go get example.com/pkg@v1.2.0\n// $ go list -m all\nfunc main() {\n    fmt.Println(\"نسخه‌ها مشخص است\")\n}",
   "tip": ""
  },
  {
   "id": 69,
   "ch": 7,
   "title": "go run برای تست سریع",
   "level": "مبتدی",
   "text": "برای اجرای سریع یک برنامه بدون ساختن باینری، go run را بزن؛ مخصوصاً موقع تست یک ایده کوچک یا اجرای مثال. اما یادت باشد go run هر بار کامپایل می‌کند، پس برای اجرای مکرر در حلقه توسعه، یک‌بار build کن…",
   "code": "// $ go run main.go\n// $ go run . arg1\nfunc main() {\n    fmt.Println(\"اجرا شد\")\n}",
   "tip": ""
  },
  {
   "id": 70,
   "ch": 7,
   "title": "ابزار gofmt و goimports",
   "level": "متوسط",
   "text": "ابزار goimports علاوه بر gofmt، ایمپورت‌های استفاده‌نشده را حذف و ایمپورت‌های لازم را اضافه می‌کند. بیشتر ادیتورها موقع ذخیره انجامش می‌دهند، ولی اگر ادیتورت این کار را نمی‌کند، goimports را نصب کن. با این دو ابزار، دیگر سر ایمپورت…",
   "code": "// $ goimports -w main.go\nfunc main() {\n    fmt.Println(\"ایمپورت‌ها مرتب است\")\n}",
   "tip": ""
  },
  {
   "id": 71,
   "ch": 8,
   "title": "تست table-driven",
   "level": "متوسط",
   "text": "به‌جای نوشتن ده تابع تست جدا، یک جدول از ورودی و خروجی مورد انتظار بساز و در یک حلقه همه را تست کن؛ به این سبک table-driven می‌گویند. اضافه کردن یک مورد جدید فقط یک خط به جدول اضافه…",
   "code": "cases := []struct{ a, b, want int }{\n    {1, 2, 3}, {0, 0, 0}}\nfor _, c := range cases {\n    if c.a+c.b != c.want { t.Fail() }\n}",
   "tip": ""
  },
  {
   "id": 72,
   "ch": 8,
   "title": "t.Helper برای خطای درست",
   "level": "متوسط",
   "text": "وقتی منطق تست را در یک تابع کمکی می‌نویسی، اول آن تابع t.Helper() را صدا بزن تا اگر تست شکست خورد، خطا به خطی اشاره کند که تابع کمکی صدا زده شده، نه داخل خود تابع. بدون این کار، پیدا کردن…",
   "code": "func check(t *testing.T, got, want int) {\n    t.Helper()\n    if got != want {\n        t.Errorf(\"got %d, want %d\", got, want)\n    }\n}",
   "tip": ""
  },
  {
   "id": 73,
   "ch": 8,
   "title": "subtest با t.Run",
   "level": "متوسط",
   "text": "با t.Run می‌توانی یک تست بزرگ را به چند زیرتست با نام مشخص تقسیم کنی؛ هر زیرتست جداگانه اجرا و گزارش می‌شود و با go test -run می‌توانی…",
   "code": "func TestAdd(t *testing.T) {\n    t.Run(\"مثبت\", func(t *testing.T) {\n        if 1+2 != 3 {\n            t.Fail()\n        }\n    })\n}",
   "tip": ""
  },
  {
   "id": 74,
   "ch": 8,
   "title": "بنچمارک با b.N",
   "level": "متوسط",
   "text": "برای اندازه‌گیری سرعت یک تابع، یک بنچمارک بنویس و حلقه را b.N بار تکرار کن؛ go test با -bench زمان هر عملیات را گزارش می‌دهد. اگر می‌خواهی تخصیص حافظه را هم ببینی، -benchmem را اضافه کن.",
   "code": "func BenchmarkAdd(b *testing.B) {\n    b.ReportAllocs()\n    for i := 0; i < b.N; i++ {\n        _ = 1 + 2\n    }\n}",
   "tip": ""
  },
  {
   "id": 75,
   "ch": 8,
   "title": "مثال‌ها با Example",
   "level": "مبتدی",
   "text": "تابع‌هایی که با Example شروع می‌شوند هم تست‌اند و هم مستندات؛ خروجی مورد انتظار را در کامنت // Output: بنویس و go test آن را بررسی می‌کند. این مثال‌ها در مستندات پکیج هم نمایش داده می‌شوند و بهترین راه برای نشان دادن نحوه استفاده از API تو هستند.",
   "code": "func ExampleAdd() {\n    fmt.Println(1 + 2)\n    // Output: 3\n}",
   "tip": ""
  },
  {
   "id": 76,
   "ch": 8,
   "title": "پوشه testdata",
   "level": "متوسط",
   "text": "فایل‌های ورودی تست، مثل نمونه JSON یا فایل متنی، را در پوشه testdata بگذار؛ ابزار go این پوشه را موقع build نادیده می‌گیرد ولی تست می‌تواند از آن بخواند. این قرارداد ساده، فایل‌های ت…",
   "code": "data, err := os.ReadFile(\"testdata/a.json\")\nif err != nil {\n    t.Fatal(err)\n}\nfmt.Println(len(data))",
   "tip": ""
  },
  {
   "id": 77,
   "ch": 8,
   "title": "t.Cleanup برای پاک‌سازی",
   "level": "متوسط",
   "text": "به‌جای defer برای پاک‌سازی در تست، از t.Cleanup استفاده کن؛ چون Cleanup حتی وقتی تست با t.Fatal متوقف شود هم اجرا می‌شود، ولی defer در آن حالت اجرا نمی‌شود. این ابزار برای بستن فایل موقت…",
   "code": "func TestX(t *testing.T) {\n    f := setup()\n    t.Cleanup(func() {\n        f.Close()\n    })\n}",
   "tip": ""
  },
  {
   "id": 78,
   "ch": 8,
   "title": "mock با اینترفیس کوچک",
   "level": "پیشرفته",
   "text": "برای تست تابعی که به سرویس خارجی وابسته است، به‌جای سرویس واقعی یک اینترفیس کوچک تعریف کن و در تست یک پیاده‌سازی جعلی بده؛ این یعنی mock.",
   "code": "type Store interface {\n    Get(id string) (string, error)\n}\ntype fakeStore struct{}\nfunc (fakeStore) Get(id string) (string, error) {\n    return \"x\", nil\n}",
   "tip": ""
  },
  {
   "id": 79,
   "ch": 8,
   "title": "fuzzing؛ ورودی تصادفی",
   "level": "پیشرفته",
   "text": "با go test -fuzz می‌توانی تابع را با ورودی‌های تصادفی تست کنی تا ورودی‌هایی که باعث panic یا خطا می‌شوند پیدا شوند؛ یک تابع Fuzz بنویس و seed اولیه بده. فازینگ برای پارس‌کننده‌ها و توابع اعتبارسنج…",
   "code": "func FuzzParse(f *testing.F) {\n    f.Add(\"123\")\n    f.Fuzz(func(t *testing.T, s string) {\n        _, _ = strconv.Atoi(s)\n    })\n}",
   "tip": ""
  },
  {
   "id": 80,
   "ch": 8,
   "title": "coverage؛ چقدر تست شده؟",
   "level": "مبتدی",
   "text": "با go test -cover می‌بینی چند درصد کدت توسط تست‌ها اجرا شده است؛ برای گزارش جزئی، -coverprofile بگیر و با go tool cover -html آن را در مرورگر ببین. خط‌های قرمز یعنی تست‌نشده.",
   "code": "// $ go test -cover ./...\n// $ go test -coverprofile=c.out ./...\n// $ go tool cover -html=c.out\nfunc main() {\n    fmt.Println(\"پوشش تست\")\n}",
   "tip": ""
  },
  {
   "id": 81,
   "ch": 9,
   "title": "sync.Pool؛ استفاده دوباره از آبجکت",
   "level": "پیشرفته",
   "text": "اگر مدام آبجکت گرانی مثل بافر می‌سازی، با sync.Pool آن را بازیافت کن تا فشار روی garbage collector کم شود. Pool آبجکت‌ها را نگه می‌دارد و موقع نیاز دوباره می‌دهد. اما Pool تضمینی برای نگه…",
   "code": "var pool = sync.Pool{New: func() any {\n    return new(bytes.Buffer)\n}}\nbuf := pool.Get().(*bytes.Buffer)\nbuf.WriteString(\"x\")\npool.Put(buf)",
   "tip": ""
  },
  {
   "id": 82,
   "ch": 9,
   "title": "strings.Builder برای ساخت رشته",
   "level": "متوسط",
   "text": "وقتی چند تکه رشته را به هم می‌چسبانی، strings.Builder سریع‌ترین راه است؛ چون یک بافر داخلی دارد و یک‌بار رشته نهایی را می‌سازد. برای چند تکه کوچک فرقی با + ندارد، ولی در حلقه یا وقتی صدها تکه داری، تفاوت سرعت و حافظه زیاد می‌شود.",
   "code": "var b strings.Builder\nb.WriteString(\"سلام \")\nb.WriteString(\"دنیا\")\nfmt.Println(b.String())",
   "tip": ""
  },
  {
   "id": 83,
   "ch": 9,
   "title": "bytes.Buffer برای بایت‌ها",
   "level": "متوسط",
   "text": "برای ساختن داده بایتی، مثل بدنه درخواست HTTP یا خروجی فایل، از bytes.Buffer استفاده کن؛ هم Write دارد و هم Read و به io.Writer وصل می‌شود. این نوع بافر رشد می‌کند و مدیریت حافظه را خودش انجام می‌دهد. وقتی داده‌ات بایت است نه رشته، Buf…",
   "code": "var buf bytes.Buffer\nbuf.WriteString(\"hello\")\nbuf.WriteByte('!')\nfmt.Println(buf.String())",
   "tip": ""
  },
  {
   "id": 84,
   "ch": 9,
   "title": "از قبل ظرفیت بده",
   "level": "متوسط",
   "text": "وقتی اندازه اسلایس یا مپ را می‌دانی، از اول با make ظرفیت بده تا Go مجبور نشود چند بار حافظه را بزرگ‌تر کند و داده را کپی کند. در حلقه‌های بزرگ تفاوت محسوسی دارد و هزینه‌اش فقط یک عدد است.",
   "code": "m := make(map[string]int, 100)\ns := make([]int, 0, 100)\nm[\"a\"] = 1\ns = append(s, 1)\nm[\"b\"] = 2\nfmt.Println(len(m), len(s))",
   "tip": ""
  },
  {
   "id": 85,
   "ch": 9,
   "title": "struct بزرگ را با اشاره‌گر بده",
   "level": "پیشرفته",
   "text": "وقتی struct بزرگ است، پاس دادنش با مقدار یعنی کپی کل فیلدها؛ با اشاره‌گر فقط یک آدرس کپی می‌شود. اگر struct بیشتر از چند فیلد دارد یا فیلدهایش بزرگ‌اند، اشاره‌گر بگیر. برای structهای کوچک، مقدار سا…",
   "code": "func process(u *User) {\n    fmt.Println(u.Name)\n}\nfunc main() {\n    process(&User{Name: \"علی\"})\n}",
   "tip": ""
  },
  {
   "id": 86,
   "ch": 9,
   "title": "کپی struct را کم کن",
   "level": "پیشرفته",
   "text": "هر بار که یک struct را با مقدار پاس می‌دهی یا در متغیر تازه ذخیره می‌کنی، همه فیلدهایش کپی می‌شوند؛ در حلقه‌های داغ این کپی‌ها جمع می‌شوند و سرعت را پایین می‌آورند. اگر فقط می‌خوانی اشاره‌گر بده؛",
   "code": "users := []User{{Name: \"a\"}, {Name: \"b\"}}\nfor i := range users {\n    u := &users[i]\n    fmt.Println(u.Name)\n}\nfmt.Println(\"تعداد:\", len(users))",
   "tip": ""
  },
  {
   "id": 87,
   "ch": 9,
   "title": "مپ در برابر اسلایس",
   "level": "متوسط",
   "text": "برای جست‌وجوی سریع بر اساس کلید، مپ انتخاب درست است؛ ولی برای تعداد کم، مثلاً کمتر از بیست مورد، حلقه روی اسلایس به‌خاطر حافظه پیوسته سریع‌تر است. مپ هش و سربار دارد و برای مجموعه‌ها…",
   "code": "items := []string{\"a\", \"b\", \"c\"}\nfound := false\nfor _, it := range items {\n    if it == \"b\" { found = true }\n}\nfmt.Println(found)",
   "tip": ""
  },
  {
   "id": 88,
   "ch": 9,
   "title": "JSON را با تگ کنترل کن",
   "level": "متوسط",
   "text": "با تگ json در struct مشخص کن هر فیلد چه نامی در خروجی داشته باشد و کدام فیلد حذف شود؛ با omitempty فیلدهای خالی را از خروجی بردار تا حجم JSON کم شود. برای داده‌های بزرگ، json.",
   "code": "type User struct {\n    Name string `json:\"name\"`\n    Age  int    `json:\"age,omitempty\"`\n}\ndata, _ := json.Marshal(User{\"علی\", 30})\nfmt.Println(string(data))",
   "tip": ""
  },
  {
   "id": 89,
   "ch": 9,
   "title": "پروفایل قبل از بهینه‌سازی",
   "level": "پیشرفته",
   "text": "قبل از اینکه کدی را بهینه کنی، با pprof پروفایل بگیر و مطمئن شو که همان‌جا گلوگاه است؛ بهینه‌سازی حدسی وقت را روی جایی می‌گذارد که مهم نیست. پروفایل CPU و حافظه را ببین، بعد فقط همان تابع را درست کن.",
   "code": "// $ go test -bench=. -benchmem\nfunc BenchmarkX(b *testing.B) {\n    for i := 0; i < b.N; i++ {\n        _ = i * 2\n    }\n}",
   "tip": ""
  },
  {
   "id": 90,
   "ch": 9,
   "title": "از تخصیص در حلقه داغ پرهیز کن",
   "level": "پیشرفته",
   "text": "هر تخصیص در حلقه‌ای که زیاد اجرا می‌شود، فشار روی garbage collector را زیاد می‌کند؛ متغیرها و بافرها را بیرون حلقه بساز و داخل حلقه استفاده کن. با go test -benchmem می‌توانی تعداد تخصیص…",
   "code": "buf := make([]byte, 0, 1024)\nfor i := 0; i < 100; i++ {\n    buf = buf[:0]\n    buf = append(buf, byte(i))\n}\nfmt.Println(len(buf))",
   "tip": ""
  },
  {
   "id": 91,
   "ch": 10,
   "title": "generics؛ یک تابع برای همه نوع‌ها",
   "level": "پیشرفته",
   "text": "با generics می‌توانی یک تابع یا نوع بنویسی که با چند نوع کار کند؛ مثل تابعی که بزرگ‌ترین عدد را از هر نوع عددی پیدا می‌کند. به‌جای تکرار کد برای int و float64، یک بار با پارامتر نوع بنویس…",
   "code": "func Max[T int | float64](a, b T) T {\n    if a > b {\n        return a\n    }\n    return b\n}",
   "tip": ""
  },
  {
   "id": 92,
   "ch": 10,
   "title": "functional options؛ پیکربندی تمیز",
   "level": "پیشرفته",
   "text": "به‌جای تابعی با ده ورودی یا struct پیکربندی جدا، از الگوی functional options استفاده کن؛ تابع سازنده چند تابع کوچک به‌عنوان گزینه می‌گیرد و هر کدام یک فیلد را تنظیم می‌کند. این سبک API را تمیز نگه…",
   "code": "type Option func(*Server)\nfunc WithPort(p int) Option {\n    return func(s *Server) {\n        s.Port = p\n    }\n}",
   "tip": ""
  },
  {
   "id": 93,
   "ch": 10,
   "title": "iota و پرچم‌های بیتی",
   "level": "پیشرفته",
   "text": "با iota و شیفت بیتی می‌توانی پرچم‌های ترکیبی بسازی؛ مثل Read و Write که با OR با هم ترکیب می‌شوند و با AND بررسی می‌شوند. این روش برای سطح دسترسی، و…",
   "code": "const (\n    Read = 1 << iota\n    Write\n    Execute\n)\nperms := Read | Write\nfmt.Println(perms & Read != 0)",
   "tip": ""
  },
  {
   "id": 94,
   "ch": 10,
   "title": "type جدید در برابر alias",
   "level": "پیشرفته",
   "text": "تعریف type MyInt int یک نوع تازه و متفاوت از int می‌سازد و نمی‌شود با هم جمعشان کرد؛ اما type MyInt = int فقط یک نام مستعار است و همان int است. برای API عمومی از alias استفاده کن تا سازگاری حفظ شود و…",
   "code": "type UserID int\ntype Name = string\nvar id UserID = 5\nvar n Name = \"علی\"\nfmt.Println(id, n)",
   "tip": ""
  },
  {
   "id": 95,
   "ch": 10,
   "title": "atomic برای شمارنده ساده",
   "level": "پیشرفته",
   "text": "برای یک شمارنده ساده که چند goroutine آن را زیاد می‌کنند، به‌جای Mutex از atomic استفاده کن؛ atomic.AddInt64 بدون قفل و خیلی سریع‌تر است. اما atomic فقط برای عملیات ساده مثل افزایش…",
   "code": "var count int64\nfunc main() {\n    go func() { atomic.AddInt64(&count, 1) }()\n    fmt.Println(atomic.LoadInt64(&count))\n}",
   "tip": ""
  },
  {
   "id": 96,
   "ch": 10,
   "title": "reflect فقط وقتی چاره نیست",
   "level": "پیشرفته",
   "text": "پکیج reflect به تو اجازه می‌دهد نوع و فیلدها را موقع اجرا ببینی، ولی کند است و خطاهایش موقع کامپایل معلوم نمی‌شود. قبل از reflect، generics یا اینترفیس را امتحان کن؛ یکی از آن‌ها کارت را راه می‌اندازد. reflect را برای کتابخانه‌های عمومی نگ…",
   "code": "v := reflect.ValueOf(42)\nfmt.Println(v.Kind())\nfmt.Println(v.Int())\nfmt.Println(v.Type())",
   "tip": ""
  },
  {
   "id": 97,
   "ch": 10,
   "title": "defer در حلقه؛ مراقب تجمع باش",
   "level": "پیشرفته",
   "text": "defer داخل حلقه تا پایان تابع اجرا نمی‌شود؛ اگر در حلقه هزار بار فایل باز کنی و بستنش را defer کنی، هزار فایل باز می‌ماند تا تابع تمام شود.",
   "code": "for _, name := range files {\n    func() {\n        f, _ := os.Open(name)\n        defer f.Close()\n        fmt.Println(f.Name())\n    }()\n}",
   "tip": ""
  },
  {
   "id": 98,
   "ch": 10,
   "title": "init را کم استفاده کن",
   "level": "متوسط",
   "text": "تابع init قبل از main و خودکار اجرا می‌شود، ولی ترتیب اجرایش بین فایل‌ها مشخص نیست و تست کردنش سخت است؛ پس فقط برای کارهای لازم، مثل ثبت درایو…",
   "code": "var config string\nfunc init() {\n    config = \"ready\"\n}\nfunc main() {\n    fmt.Println(config)\n}",
   "tip": ""
  },
  {
   "id": 99,
   "ch": 10,
   "title": "blank import برای اثر جانبی",
   "level": "پیشرفته",
   "text": "یک پکیج را گاهی فقط برای init آن ایمپورت می‌کنی، مثل ثبت یک درایور دیتابیس؛ با _ ایمپورتش کن تا کامپایلر به استفاده‌نشده بودن گیر ندهد. این ایمپورت یعنی «فقط اجراش کن»، اما وابستگی پنهان می‌سازد.",
   "code": "import (\n    _ \"github.com/lib/pq\"\n    // با این ایمپورت، درایور در init ثبت می‌شود\n    \"database/sql\"\n)",
   "tip": ""
  },
  {
   "id": 100,
   "ch": 10,
   "title": "context.Value فقط برای داده عبوری",
   "level": "پیشرفته",
   "text": "از context.Value فقط برای داده‌هایی استفاده کن که در درخواست عبور می‌کنند، مثل شناسه درخواست یا اطلاعات احراز هویت؛ هرگز برای ورودی‌های اختیاری تابع از آن استفاده نکن، چون نوع داده پنهان می‌ما…",
   "code": "type key string\nconst reqID key = \"reqID\"\nctx := context.Background()\nctx = context.WithValue(ctx, reqID, \"123\")\nfmt.Println(ctx.Value(reqID))",
   "tip": ""
  }
 ]
};
