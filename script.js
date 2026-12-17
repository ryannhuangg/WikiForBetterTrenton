const A={
en:{signup:'Create account',noAcct:"Don't have an account? Sign up",haveAcct:'Already have an account? Sign in',signout:'Sign out',confirm:'Check your email to confirm your account, then sign in.',err:'Something went wrong. Check your details and try again.',notReady:'Accounts are not set up yet.',signedAs:'Signed in as',empty:'No meetings yet.',loading:'Loading…',related:'Related articles',seeImg:'See images',remember:'Remember me'},
es:{signup:'Crear cuenta',noAcct:'¿No tienes cuenta? Regístrate',haveAcct:'¿Ya tienes cuenta? Inicia sesión',signout:'Cerrar sesión',confirm:'Revisa tu correo para confirmar tu cuenta y luego inicia sesión.',err:'Algo salió mal. Revisa tus datos e inténtalo de nuevo.',notReady:'Las cuentas aún no están configuradas.',signedAs:'Sesión iniciada como',empty:'Aún no hay reuniones.',loading:'Cargando…',related:'Artículos relacionados',seeImg:'Ver imágenes',remember:'Recordarme'},
hi:{signup:'खाता बनाएँ',noAcct:'खाता नहीं है? साइन अप करें',haveAcct:'पहले से खाता है? साइन इन करें',signout:'साइन आउट',confirm:'अपना खाता पक्का करने के लिए ईमेल देखें, फिर साइन इन करें।',err:'कुछ गड़बड़ हो गई। अपनी जानकारी जाँचकर फिर कोशिश करें।',notReady:'खाते अभी सेट नहीं हैं।',signedAs:'साइन इन किया हुआ:',empty:'अभी कोई बैठक नहीं।',loading:'लोड हो रहा है…',related:'संबंधित लेख',seeImg:'चित्र देखें',remember:'मुझे याद रखें'},
tl:{signup:'Gumawa ng account',noAcct:'Wala pang account? Mag-sign up',haveAcct:'May account na? Mag-sign in',signout:'Mag-sign out',confirm:'Tingnan ang iyong email para kumpirmahin ang account, saka mag-sign in.',err:'Nagkaproblema. Suriin ang iyong detalye at subukan muli.',notReady:'Hindi pa naka-set up ang mga account.',signedAs:'Naka-sign in bilang',empty:'Wala pang pulong.',loading:'Naglo-load…',related:'Mga kaugnay na artikulo',seeImg:'Tingnan ang mga larawan',remember:'Tandaan ako'},
ko:{signup:'계정 만들기',noAcct:'계정이 없나요? 가입하기',haveAcct:'이미 계정이 있나요? 로그인',signout:'로그아웃',confirm:'이메일을 확인해 계정을 인증한 후 로그인하세요.',err:'문제가 발생했습니다. 정보를 확인하고 다시 시도하세요.',notReady:'계정 기능이 아직 설정되지 않았습니다.',signedAs:'로그인 계정:',empty:'아직 회의가 없습니다.',loading:'불러오는 중…',related:'관련 글',seeImg:'사진 보기',remember:'로그인 상태 유지'},
zh:{signup:'创建账户',noAcct:'没有账户？注册',haveAcct:'已有账户？登录',signout:'退出登录',confirm:'请查收邮件确认账户，然后登录。',err:'出错了。请检查信息后重试。',notReady:'账户功能尚未设置。',signedAs:'当前登录：',empty:'暂无会议。',loading:'加载中…',related:'相关文章',seeImg:'查看图片',remember:'记住我'}
};

Object.assign(A.en,{access:"Accessibility",aTheme:"Theme",aAuto:"System",aLight:"Light",aDark:"Dark",aSize:"Text size",aContrast:"High contrast",aMotion:"Reduce motion",aMarks:"Mark selected items with underlines and checks, not color alone",aReset:"Reset to defaults",aDevSize:"Match device text size",aHint:"Need larger text or higher contrast?",aAdjust:"Adjust",aNo:"No thanks"});
Object.assign(A.es,{access:"Accesibilidad",aTheme:"Tema",aAuto:"Sistema",aLight:"Claro",aDark:"Oscuro",aSize:"Tamaño del texto",aContrast:"Alto contraste",aMotion:"Reducir movimiento",aMarks:"Marcar lo seleccionado con subrayados y marcas, no solo con color",aReset:"Restablecer",aDevSize:"Usar el tamaño de texto del dispositivo",aHint:"¿Necesitas texto más grande o más contraste?",aAdjust:"Ajustar",aNo:"No, gracias"});
Object.assign(A.hi,{access:"सुलभता",aTheme:"थीम",aAuto:"सिस्टम",aLight:"हल्का",aDark:"गहरा",aSize:"टेक्स्ट का आकार",aContrast:"उच्च कंट्रास्ट",aMotion:"एनिमेशन कम करें",aMarks:"चुने हुए आइटम को केवल रंग से नहीं, रेखांकन और निशान से दिखाएँ",aReset:"डिफ़ॉल्ट पर लौटें",aDevSize:"डिवाइस के टेक्स्ट आकार का उपयोग करें",aHint:"बड़ा टेक्स्ट या ज़्यादा कंट्रास्ट चाहिए?",aAdjust:"बदलें",aNo:"नहीं, धन्यवाद"});
Object.assign(A.tl,{access:"Aksesibilidad",aTheme:"Tema",aAuto:"Sistema",aLight:"Maliwanag",aDark:"Madilim",aSize:"Laki ng teksto",aContrast:"Mataas na contrast",aMotion:"Bawasan ang galaw",aMarks:"Markahan ang napili ng underline at tsek, hindi kulay lang",aReset:"I-reset",aDevSize:"Gamitin ang laki ng teksto ng device",aHint:"Kailangan ng mas malaking teksto o mas mataas na contrast?",aAdjust:"I-adjust",aNo:"Hindi, salamat"});
Object.assign(A.ko,{access:"접근성",aTheme:"테마",aAuto:"시스템",aLight:"라이트",aDark:"다크",aSize:"글자 크기",aContrast:"고대비",aMotion:"움직임 줄이기",aMarks:"선택 항목을 색상만이 아니라 밑줄과 체크로 표시",aReset:"기본값으로 되돌리기",aDevSize:"기기 글자 크기 따르기",aHint:"더 큰 글자나 높은 대비가 필요하신가요?",aAdjust:"조정",aNo:"괜찮아요"});
Object.assign(A.zh,{access:"无障碍",aTheme:"主题",aAuto:"跟随系统",aLight:"浅色",aDark:"深色",aSize:"文字大小",aContrast:"高对比度",aMotion:"减少动画",aMarks:"用下划线和对勾标记所选项，而不只靠颜色",aReset:"恢复默认",aDevSize:"跟随设备文字大小",aHint:"需要更大的文字或更高的对比度吗？",aAdjust:"调整",aNo:"不用了"});

Object.assign(A.en,{maxC:"Up to {n} characters",badLogin:"Incorrect email or password.",needConfirm:"Confirm your email first. Check your inbox for the link.",exists:"An account with this email already exists. Sign in instead.",weakPw:"Password must be at least 6 characters.",rate:"Too many attempts. Wait a minute and try again.",badEmail:"Enter a valid email address.",pwHint:"At least 6 characters"});
Object.assign(A.es,{maxC:"Máximo {n} caracteres",badLogin:"Correo o contraseña incorrectos.",needConfirm:"Primero confirma tu correo. Revisa tu bandeja de entrada.",exists:"Ya existe una cuenta con este correo. Inicia sesión.",weakPw:"La contraseña debe tener al menos 6 caracteres.",rate:"Demasiados intentos. Espera un minuto e inténtalo de nuevo.",badEmail:"Introduce un correo válido.",pwHint:"Al menos 6 caracteres"});
Object.assign(A.hi,{maxC:"अधिकतम {n} अक्षर",badLogin:"ईमेल या पासवर्ड गलत है।",needConfirm:"पहले अपना ईमेल पक्का करें। इनबॉक्स में लिंक देखें।",exists:"इस ईमेल से खाता पहले से है। साइन इन करें।",weakPw:"पासवर्ड कम से कम 6 अक्षर का होना चाहिए।",rate:"बहुत ज़्यादा कोशिशें। एक मिनट रुककर फिर कोशिश करें।",badEmail:"सही ईमेल पता डालें।",pwHint:"कम से कम 6 अक्षर"});
Object.assign(A.tl,{maxC:"Hanggang {n} character",badLogin:"Mali ang email o password.",needConfirm:"Kumpirmahin muna ang iyong email. Tingnan ang inbox para sa link.",exists:"May account na gamit ang email na ito. Mag-sign in na lang.",weakPw:"Dapat ay hindi bababa sa 6 na character ang password.",rate:"Masyadong maraming subok. Maghintay ng isang minuto.",badEmail:"Maglagay ng wastong email address.",pwHint:"Hindi bababa sa 6 na character"});
Object.assign(A.ko,{maxC:"최대 {n}자",badLogin:"이메일 또는 비밀번호가 올바르지 않습니다.",needConfirm:"먼저 이메일을 인증하세요. 받은편지함에서 링크를 확인하세요.",exists:"이 이메일로 이미 계정이 있습니다. 로그인하세요.",weakPw:"비밀번호는 6자 이상이어야 합니다.",rate:"시도가 너무 많습니다. 잠시 후 다시 시도하세요.",badEmail:"올바른 이메일 주소를 입력하세요.",pwHint:"6자 이상"});
Object.assign(A.zh,{maxC:"最多 {n} 个字符",badLogin:"邮箱或密码不正确。",needConfirm:"请先确认邮箱。查看收件箱中的链接。",exists:"该邮箱已有账户，请直接登录。",weakPw:"密码至少需要 6 个字符。",rate:"尝试次数过多，请稍等一分钟再试。",badEmail:"请输入有效的邮箱地址。",pwHint:"至少 6 个字符"});

Object.assign(A.en,{tagsF:"Tags (up to 5)",tagPh:"e.g. bike lane",tagHint:"Press Enter or comma to add. Up to {n} tags.",tagMax:"You can add up to 5 tags.",userSub:"User submitted",readArt:"Read article",rmTag:"Remove tag {x}"});
Object.assign(A.es,{tagsF:"Etiquetas (hasta 5)",tagPh:"p. ej. ciclovía",tagHint:"Pulsa Intro o coma para añadir. Hasta {n} etiquetas.",tagMax:"Puedes añadir hasta 5 etiquetas.",userSub:"Enviado por un usuario",readArt:"Leer artículo",rmTag:"Quitar etiqueta {x}"});
Object.assign(A.hi,{tagsF:"टैग (अधिकतम 5)",tagPh:"जैसे बाइक लेन",tagHint:"जोड़ने के लिए Enter या कॉमा दबाएँ। अधिकतम {n} टैग।",tagMax:"आप अधिकतम 5 टैग जोड़ सकते हैं।",userSub:"उपयोगकर्ता द्वारा भेजा गया",readArt:"लेख पढ़ें",rmTag:"टैग {x} हटाएँ"});
Object.assign(A.tl,{tagsF:"Mga tag (hanggang 5)",tagPh:"hal. bike lane",tagHint:"Pindutin ang Enter o kuwit para magdagdag. Hanggang {n} tag.",tagMax:"Hanggang 5 tag lang ang maaari.",userSub:"Isinumite ng user",readArt:"Basahin ang artikulo",rmTag:"Alisin ang tag na {x}"});
Object.assign(A.ko,{tagsF:"태그 (최대 5개)",tagPh:"예: 자전거 도로",tagHint:"Enter 또는 쉼표를 눌러 추가하세요. 최대 {n}개.",tagMax:"태그는 최대 5개까지 추가할 수 있습니다.",userSub:"사용자 제출",readArt:"글 읽기",rmTag:"태그 {x} 삭제"});
Object.assign(A.zh,{tagsF:"标签（最多 5 个）",tagPh:"例如：自行车道",tagHint:"按回车或逗号添加。最多 {n} 个标签。",tagMax:"最多只能添加 5 个标签。",userSub:"用户投稿",readArt:"阅读文章",rmTag:"删除标签 {x}"});

Object.assign(A.en,{relF:"Related articles (optional, up to 3)",relNone:"No articles in this topic yet.",relHint:"Pick the articles that explain what the photo shows.",relT:"Related articles"});
Object.assign(A.es,{relF:"Artículos relacionados (opcional, hasta 3)",relNone:"Aún no hay artículos en este tema.",relHint:"Elige los artículos que explican lo que muestra la foto.",relT:"Artículos relacionados"});
Object.assign(A.hi,{relF:"संबंधित लेख (वैकल्पिक, अधिकतम 3)",relNone:"इस विषय में अभी कोई लेख नहीं है।",relHint:"वे लेख चुनें जो फ़ोटो में दिख रही चीज़ समझाते हैं।",relT:"संबंधित लेख"});
Object.assign(A.tl,{relF:"Mga kaugnay na artikulo (opsyonal, hanggang 3)",relNone:"Wala pang artikulo sa paksang ito.",relHint:"Piliin ang mga artikulong nagpapaliwanag sa nasa larawan.",relT:"Mga kaugnay na artikulo"});
Object.assign(A.ko,{relF:"관련 글 (선택, 최대 3개)",relNone:"이 주제에는 아직 글이 없습니다.",relHint:"사진 속 내용을 설명하는 글을 선택하세요.",relT:"관련 글"});
Object.assign(A.zh,{relF:"相关文章（可选，最多 3 篇）",relNone:"此主题暂无文章。",relHint:"请选择能解释照片内容的文章。",relT:"相关文章"});

Object.assign(A.en,{relPh:"Type to search articles",relMax:"You can pick up to 3 articles."});
Object.assign(A.es,{relPh:"Escribe para buscar artículos",relMax:"Puedes elegir hasta 3 artículos."});
Object.assign(A.hi,{relPh:"लेख खोजने के लिए टाइप करें",relMax:"आप अधिकतम 3 लेख चुन सकते हैं।"});
Object.assign(A.tl,{relPh:"Mag-type para maghanap ng artikulo",relMax:"Hanggang 3 artikulo lang ang maaari."});
Object.assign(A.ko,{relPh:"글을 검색하려면 입력하세요",relMax:"글은 최대 3개까지 선택할 수 있습니다."});
Object.assign(A.zh,{relPh:"输入以搜索文章",relMax:"最多可选择 3 篇文章。"});

Object.assign(A.en,{loadErr:"Could not load meetings. Check your connection and try again.",retry:"Try again"});
Object.assign(A.es,{loadErr:"No se pudieron cargar las reuniones. Revisa tu conexión e inténtalo de nuevo.",retry:"Reintentar"});
Object.assign(A.hi,{loadErr:"बैठकें लोड नहीं हो सकीं। अपना कनेक्शन जाँचें और फिर कोशिश करें।",retry:"फिर कोशिश करें"});
Object.assign(A.tl,{loadErr:"Hindi ma-load ang mga pulong. Suriin ang koneksyon at subukan muli.",retry:"Subukan muli"});
Object.assign(A.ko,{loadErr:"회의를 불러오지 못했습니다. 연결을 확인하고 다시 시도하세요.",retry:"다시 시도"});
Object.assign(A.zh,{loadErr:"无法加载会议。请检查网络连接后重试。",retry:"重试"});

Object.assign(A.en,{noTagged:"No photos with this tag yet.",tagsL:"Tags",photosOf:"Photos of this"});
Object.assign(A.es,{noTagged:"Aún no hay fotos con esta etiqueta.",tagsL:"Etiquetas",photosOf:"Fotos de esto"});
Object.assign(A.hi,{noTagged:"इस टैग वाली अभी कोई तस्वीर नहीं है।",tagsL:"टैग",photosOf:"इसकी तस्वीरें"});
Object.assign(A.tl,{noTagged:"Wala pang larawang may ganitong tag.",tagsL:"Mga tag",photosOf:"Mga larawan nito"});
Object.assign(A.ko,{noTagged:"이 태그가 있는 사진이 아직 없습니다.",tagsL:"태그",photosOf:"관련 사진"});
Object.assign(A.zh,{noTagged:"还没有带此标签的照片。",tagsL:"标签",photosOf:"相关照片"});

Object.assign(A.en,{fmt:'Use a JPG, PNG, WebP or GIF image.'});
Object.assign(A.es,{fmt:'Usa una imagen JPG, PNG, WebP o GIF.'});
Object.assign(A.hi,{fmt:'JPG, PNG, WebP या GIF इमेज चुनें।'});
Object.assign(A.tl,{fmt:'Gumamit ng JPG, PNG, WebP o GIF na larawan.'});
Object.assign(A.ko,{fmt:'JPG, PNG, WebP 또는 GIF 이미지를 사용하세요.'});
Object.assign(A.zh,{fmt:'请使用 JPG、PNG、WebP 或 GIF 图片。'});
Object.assign(A.en,{aCvd:'Colorblind-friendly topic colors'});
Object.assign(A.es,{aCvd:'Colores de temas aptos para daltonismo'});
Object.assign(A.hi,{aCvd:'रंग-दृष्टि दोष के अनुकूल विषय रंग'});
Object.assign(A.tl,{aCvd:'Mga kulay ng paksa na angkop sa colorblind'});
Object.assign(A.ko,{aCvd:'색각 이상에 맞춘 주제 색상'});
Object.assign(A.zh,{aCvd:'适合色盲的主题颜色'});
Object.assign(A.en,{undo:'Undo',axDone:'Settings reset.'});
Object.assign(A.es,{undo:'Deshacer',axDone:'Ajustes restablecidos.'});
Object.assign(A.hi,{undo:'पूर्ववत करें',axDone:'सेटिंग्स रीसेट हो गईं।'});
Object.assign(A.tl,{undo:'I-undo',axDone:'Na-reset ang mga setting.'});
Object.assign(A.ko,{undo:'실행 취소',axDone:'설정을 초기화했습니다.'});
Object.assign(A.zh,{undo:'撤销',axDone:'设置已重置。'});
Object.assign(A.en,{ad:{admin:'Admin',adminOnly:'Admins only.',mtgs:'Meetings',subs:'Submissions',wikiT:'Wiki',mDate:'Meeting date',title:'Title',outcomeF:'Outcome (optional, shown on the meeting card)',summary:'Summary',relA:'Related articles',saveM:'Save meeting',cancelEd:'Cancel edit',filter:'Filter',topic:'Topic',shortS:'Short summary',bodyF:'Body (blank line between paragraphs)',imgUrl:'Image URL',imgCr:'Image credit',imgAlt:'Image alt text (describes the photo for screen readers)',saveW:'Save wiki article',caption:'Caption',tagsCsv:'Tags (comma-separated, max 5)',saveS:'Save submission',showRev:'Show reviewed',noSubs:'No submissions.',noPend:'No pending submissions.',viewPhoto:'View photo',edit:'Edit',approve:'Approve',reject:'Reject',del:'Delete',saved:'Saved.',couldNot:'Could not save: ',failed:'Failed: ',mDel:'Meeting deleted.',wDel:'Wiki article deleted. It was also removed from any meetings.',sDel:'Submission deleted.',sApp:'Submission approved.',sRej:'Submission rejected.',status:'Status: ',topicL:'Topic: ',submitted:'Submitted: ',pending:'pending',approved:'approved',rejected:'rejected'}});
Object.assign(A.es,{ad:{admin:'Administración',adminOnly:'Solo para administradores.',mtgs:'Reuniones',subs:'Envíos',wikiT:'Wiki',mDate:'Fecha de la reunión',title:'Título',outcomeF:'Resultado (opcional, se muestra en la tarjeta de la reunión)',summary:'Resumen',relA:'Artículos relacionados',saveM:'Guardar reunión',cancelEd:'Cancelar edición',filter:'Filtrar',topic:'Tema',shortS:'Resumen corto',bodyF:'Texto (deja una línea en blanco entre párrafos)',imgUrl:'URL de la imagen',imgCr:'Crédito de la imagen',imgAlt:'Texto alternativo (describe la foto para lectores de pantalla)',saveW:'Guardar artículo',caption:'Pie de foto',tagsCsv:'Etiquetas (separadas por comas, máx. 5)',saveS:'Guardar envío',showRev:'Mostrar revisados',noSubs:'No hay envíos.',noPend:'No hay envíos pendientes.',viewPhoto:'Ver foto',edit:'Editar',approve:'Aprobar',reject:'Rechazar',del:'Eliminar',saved:'Guardado.',couldNot:'No se pudo guardar: ',failed:'Error: ',mDel:'Reunión eliminada.',wDel:'Artículo eliminado. También se quitó de las reuniones.',sDel:'Envío eliminado.',sApp:'Envío aprobado.',sRej:'Envío rechazado.',status:'Estado: ',topicL:'Tema: ',submitted:'Enviado: ',pending:'pendiente',approved:'aprobado',rejected:'rechazado'}});
Object.assign(A.zh,{ad:{admin:'管理',adminOnly:'仅限管理员。',mtgs:'会议',subs:'投稿',wikiT:'百科',mDate:'会议日期',title:'标题',outcomeF:'结果（可选，显示在会议卡片上）',summary:'摘要',relA:'相关文章',saveM:'保存会议',cancelEd:'取消编辑',filter:'筛选',topic:'主题',shortS:'简短摘要',bodyF:'正文（段落之间空一行）',imgUrl:'图片网址',imgCr:'图片来源',imgAlt:'图片替代文字（为读屏软件描述照片）',saveW:'保存百科文章',caption:'说明',tagsCsv:'标签（用逗号分隔，最多 5 个）',saveS:'保存投稿',showRev:'显示已审核',noSubs:'没有投稿。',noPend:'没有待审核的投稿。',viewPhoto:'查看照片',edit:'编辑',approve:'通过',reject:'拒绝',del:'删除',saved:'已保存。',couldNot:'无法保存：',failed:'失败：',mDel:'会议已删除。',wDel:'百科文章已删除，并已从相关会议中移除。',sDel:'投稿已删除。',sApp:'投稿已通过。',sRej:'投稿已拒绝。',status:'状态：',topicL:'主题：',submitted:'提交时间：',pending:'待审核',approved:'已通过',rejected:'已拒绝'}});
Object.assign(A.tl,{ad:{admin:'Admin',adminOnly:'Para sa admin lamang.',mtgs:'Mga pulong',subs:'Mga isinumite',wikiT:'Wiki',mDate:'Petsa ng pulong',title:'Pamagat',outcomeF:'Resulta (opsyonal, makikita sa card ng pulong)',summary:'Buod',relA:'Mga kaugnay na artikulo',saveM:'I-save ang pulong',cancelEd:'Kanselahin ang pag-edit',filter:'Salain',topic:'Paksa',shortS:'Maikling buod',bodyF:'Nilalaman (blangkong linya sa pagitan ng mga talata)',imgUrl:'URL ng larawan',imgCr:'Kredito ng larawan',imgAlt:'Alt text ng larawan (inilalarawan ang larawan para sa screen reader)',saveW:'I-save ang artikulo',caption:'Paglalarawan',tagsCsv:'Mga tag (hiwalay sa kuwit, hanggang 5)',saveS:'I-save ang isinumite',showRev:'Ipakita ang nasuri na',noSubs:'Walang isinumite.',noPend:'Walang naghihintay na isinumite.',viewPhoto:'Tingnan ang larawan',edit:'I-edit',approve:'Aprubahan',reject:'Tanggihan',del:'Burahin',saved:'Na-save.',couldNot:'Hindi ma-save: ',failed:'Nabigo: ',mDel:'Nabura ang pulong.',wDel:'Nabura ang artikulo. Inalis din ito sa mga pulong.',sDel:'Nabura ang isinumite.',sApp:'Naaprubahan ang isinumite.',sRej:'Tinanggihan ang isinumite.',status:'Katayuan: ',topicL:'Paksa: ',submitted:'Isinumite: ',pending:'naghihintay',approved:'aprubado',rejected:'tinanggihan'}});
Object.assign(A.ko,{ad:{admin:'관리자',adminOnly:'관리자 전용입니다.',mtgs:'회의',subs:'제출물',wikiT:'위키',mDate:'회의 날짜',title:'제목',outcomeF:'결과 (선택, 회의 카드에 표시)',summary:'요약',relA:'관련 글',saveM:'회의 저장',cancelEd:'편집 취소',filter:'필터',topic:'주제',shortS:'짧은 요약',bodyF:'본문 (문단 사이에 빈 줄)',imgUrl:'이미지 URL',imgCr:'이미지 출처',imgAlt:'이미지 대체 텍스트 (화면 낭독기용 사진 설명)',saveW:'위키 글 저장',caption:'설명',tagsCsv:'태그 (쉼표로 구분, 최대 5개)',saveS:'제출물 저장',showRev:'검토한 항목 보기',noSubs:'제출물이 없습니다.',noPend:'대기 중인 제출물이 없습니다.',viewPhoto:'사진 보기',edit:'편집',approve:'승인',reject:'거절',del:'삭제',saved:'저장했습니다.',couldNot:'저장할 수 없습니다: ',failed:'실패: ',mDel:'회의를 삭제했습니다.',wDel:'위키 글을 삭제했습니다. 관련 회의에서도 제거되었습니다.',sDel:'제출물을 삭제했습니다.',sApp:'제출물을 승인했습니다.',sRej:'제출물을 거절했습니다.',status:'상태: ',topicL:'주제: ',submitted:'제출일: ',pending:'대기 중',approved:'승인됨',rejected:'거절됨'}});
Object.assign(A.hi,{ad:{admin:'एडमिन',adminOnly:'केवल एडमिन के लिए।',mtgs:'बैठकें',subs:'सबमिशन',wikiT:'विकी',mDate:'बैठक की तारीख',title:'शीर्षक',outcomeF:'परिणाम (वैकल्पिक, बैठक कार्ड पर दिखता है)',summary:'सारांश',relA:'संबंधित लेख',saveM:'बैठक सहेजें',cancelEd:'संपादन रद्द करें',filter:'फ़िल्टर',topic:'विषय',shortS:'छोटा सारांश',bodyF:'मुख्य पाठ (अनुच्छेदों के बीच खाली पंक्ति)',imgUrl:'इमेज URL',imgCr:'इमेज का श्रेय',imgAlt:'इमेज का वैकल्पिक पाठ (स्क्रीन रीडर के लिए फ़ोटो का विवरण)',saveW:'विकी लेख सहेजें',caption:'कैप्शन',tagsCsv:'टैग (कॉमा से अलग, अधिकतम 5)',saveS:'सबमिशन सहेजें',showRev:'समीक्षा किए गए दिखाएँ',noSubs:'कोई सबमिशन नहीं।',noPend:'कोई लंबित सबमिशन नहीं।',viewPhoto:'फ़ोटो देखें',edit:'संपादित करें',approve:'स्वीकृत करें',reject:'अस्वीकार करें',del:'हटाएँ',saved:'सहेजा गया।',couldNot:'सहेजा नहीं जा सका: ',failed:'विफल: ',mDel:'बैठक हटाई गई।',wDel:'विकी लेख हटाया गया। इसे बैठकों से भी हटा दिया गया।',sDel:'सबमिशन हटाया गया।',sApp:'सबमिशन स्वीकृत।',sRej:'सबमिशन अस्वीकृत।',status:'स्थिति: ',topicL:'विषय: ',submitted:'सबमिट किया गया: ',pending:'लंबित',approved:'स्वीकृत',rejected:'अस्वीकृत'}});
Object.assign(A.en,{meeting:'Meeting',discussed:'Discussed at council meetings'});
Object.assign(A.es,{meeting:'Reunión',discussed:'Tratado en reuniones del concejo'});
Object.assign(A.zh,{meeting:'会议',discussed:'在市议会会议中讨论过'});
Object.assign(A.tl,{meeting:'Pulong',discussed:'Tinalakay sa mga pulong ng konseho'});
Object.assign(A.ko,{meeting:'회의',discussed:'시의회 회의에서 다룬 내용'});
Object.assign(A.hi,{meeting:'बैठक',discussed:'परिषद की बैठकों में चर्चा हुई'});
Object.assign(A.en,{moreTags:'More tags',tagSearch:'Search tags'});
Object.assign(A.es,{moreTags:'Más etiquetas',tagSearch:'Buscar etiquetas'});
Object.assign(A.zh,{moreTags:'更多标签',tagSearch:'搜索标签'});
Object.assign(A.tl,{moreTags:'Iba pang tag',tagSearch:'Maghanap ng tag'});
Object.assign(A.ko,{moreTags:'태그 더 보기',tagSearch:'태그 검색'});
Object.assign(A.hi,{moreTags:'और टैग',tagSearch:'टैग खोजें'});
Object.assign(A.en,{locF:'Location (optional)',locNone:'No location added.',locPhoto:'Location found in the photo:',locSet:'Location set:',locMe:'Use my location',locPick:'Pick on map',locAdj:'Adjust on map',locRm:'Remove location',locFail:"Couldn't get your location. Try picking it on the map.",mapPickT:'Tap to zoom in, then tap to place the pin. Drag it to adjust.',done:'Done',cancel:'Cancel',mapView:'Map view',gridView:'Grid view',mapT:'Photo map',onMap:'Show on map',noMap:'No photos with a location yet.',mapLbl:'Map of photo locations. Grid view lists the same photos.'});
Object.assign(A.es,{locF:'Ubicación (opcional)',locNone:'Sin ubicación.',locPhoto:'Ubicación encontrada en la foto:',locSet:'Ubicación elegida:',locMe:'Usar mi ubicación',locPick:'Elegir en el mapa',locAdj:'Ajustar en el mapa',locRm:'Quitar ubicación',locFail:'No se pudo obtener tu ubicación. Elígela en el mapa.',mapPickT:'Toca para acercar y luego toca para poner el marcador. Arrástralo para ajustarlo.',done:'Listo',cancel:'Cancelar',mapView:'Mapa',gridView:'Cuadrícula',mapT:'Mapa de fotos',onMap:'Ver en el mapa',noMap:'Aún no hay fotos con ubicación.',mapLbl:'Mapa de ubicaciones de las fotos. La cuadrícula muestra las mismas fotos.'});
Object.assign(A.zh,{locF:'位置（可选）',locNone:'未添加位置。',locPhoto:'已从照片中找到位置：',locSet:'已设置位置：',locMe:'使用我的位置',locPick:'在地图上选择',locAdj:'在地图上调整',locRm:'移除位置',locFail:'无法获取你的位置。请在地图上选择。',mapPickT:'点按放大，再点按放置标记。拖动可调整。',done:'完成',cancel:'取消',mapView:'地图视图',gridView:'网格视图',mapT:'照片地图',onMap:'在地图上查看',noMap:'还没有带位置的照片。',mapLbl:'照片位置地图。网格视图列出相同的照片。'});
Object.assign(A.tl,{locF:'Lokasyon (opsyonal)',locNone:'Walang lokasyon.',locPhoto:'Nakita ang lokasyon sa larawan:',locSet:'Naitakda ang lokasyon:',locMe:'Gamitin ang lokasyon ko',locPick:'Pumili sa mapa',locAdj:'Ayusin sa mapa',locRm:'Alisin ang lokasyon',locFail:'Hindi makuha ang lokasyon mo. Pumili na lang sa mapa.',mapPickT:'I-tap para mag-zoom in, saka i-tap para ilagay ang pin. I-drag para ayusin.',done:'Tapos',cancel:'Kanselahin',mapView:'Mapa',gridView:'Grid',mapT:'Mapa ng mga larawan',onMap:'Ipakita sa mapa',noMap:'Wala pang larawang may lokasyon.',mapLbl:'Mapa ng lokasyon ng mga larawan. Nasa grid ang parehong mga larawan.'});
Object.assign(A.ko,{locF:'위치 (선택)',locNone:'위치가 없습니다.',locPhoto:'사진에서 위치를 찾았습니다:',locSet:'위치 설정됨:',locMe:'내 위치 사용',locPick:'지도에서 선택',locAdj:'지도에서 조정',locRm:'위치 삭제',locFail:'위치를 가져올 수 없습니다. 지도에서 선택해 주세요.',mapPickT:'눌러서 확대한 뒤 다시 눌러 핀을 놓으세요. 끌어서 조정할 수 있습니다.',done:'완료',cancel:'취소',mapView:'지도 보기',gridView:'격자 보기',mapT:'사진 지도',onMap:'지도에서 보기',noMap:'아직 위치가 있는 사진이 없습니다.',mapLbl:'사진 위치 지도. 격자 보기에 같은 사진이 있습니다.'});
Object.assign(A.hi,{locF:'स्थान (वैकल्पिक)',locNone:'कोई स्थान नहीं जोड़ा गया।',locPhoto:'तस्वीर में स्थान मिला:',locSet:'स्थान सेट:',locMe:'मेरा स्थान इस्तेमाल करें',locPick:'मैप पर चुनें',locAdj:'मैप पर ठीक करें',locRm:'स्थान हटाएँ',locFail:'आपका स्थान नहीं मिल सका। मैप पर चुनें।',mapPickT:'ज़ूम करने के लिए टैप करें, फिर पिन लगाने के लिए टैप करें। ठीक करने के लिए खींचें।',done:'हो गया',cancel:'रद्द करें',mapView:'मैप दृश्य',gridView:'ग्रिड दृश्य',mapT:'तस्वीरों का मैप',onMap:'मैप पर देखें',noMap:'अभी स्थान वाली कोई तस्वीर नहीं है।',mapLbl:'तस्वीरों के स्थानों का मैप। ग्रिड दृश्य में वही तस्वीरें हैं।'});
Object.assign(A.en,{slow:"You're submitting too quickly. Please wait a few minutes and try again."});
Object.assign(A.es,{slow:'Estás enviando demasiado rápido. Espera unos minutos e inténtalo de nuevo.'});
Object.assign(A.zh,{slow:'提交太频繁了。请等几分钟再试。'});
Object.assign(A.tl,{slow:'Masyadong mabilis ang pagsusumite mo. Maghintay ng ilang minuto at subukang muli.'});
Object.assign(A.ko,{slow:'너무 빠르게 제출하고 있습니다. 몇 분 후 다시 시도해 주세요.'});
Object.assign(A.hi,{slow:'आप बहुत जल्दी-जल्दी भेज रहे हैं। कुछ मिनट रुककर फिर कोशिश करें।'});
Object.assign(A.en,{zIn:'Zoom in',zOut:'Zoom out',tilesErr:"The map background couldn't load. Check your connection; the pins still work."});
Object.assign(A.es,{zIn:'Acercar',zOut:'Alejar',tilesErr:'No se pudo cargar el fondo del mapa. Revisa tu conexión; los marcadores siguen funcionando.'});
Object.assign(A.zh,{zIn:'放大',zOut:'缩小',tilesErr:'地图底图无法加载。请检查网络；标记仍可使用。'});
Object.assign(A.tl,{zIn:'Mag-zoom in',zOut:'Mag-zoom out',tilesErr:'Hindi ma-load ang background ng mapa. Tingnan ang koneksyon mo; gumagana pa rin ang mga pin.'});
Object.assign(A.ko,{zIn:'확대',zOut:'축소',tilesErr:'지도 배경을 불러올 수 없습니다. 연결을 확인하세요. 핀은 계속 작동합니다.'});
Object.assign(A.hi,{zIn:'ज़ूम इन',zOut:'ज़ूम आउट',tilesErr:'मैप का बैकग्राउंड लोड नहीं हो सका। अपना कनेक्शन जाँचें; पिन फिर भी काम करते हैं।'});
Object.assign(A.en.ad,{descM:'Post a council meeting summary, then link the wiki articles it touches.',descW:'Create and edit the plain-language articles shown in the Wiki tab.',descS:'Review photos people submitted. Approve to publish them, reject to hide them.',addM:'Add a meeting',editM:'Edit meeting',allM:'Posted meetings',addW:'Add a wiki article',editW:'Edit wiki article',allW:'All wiki articles',editS:'Edit submission',review:'Waiting for review',allS:'All submissions'});
Object.assign(A.es.ad,{descM:'Publica el resumen de una reunión del concejo y vincula los artículos de la wiki relacionados.',descW:'Crea y edita los artículos en lenguaje sencillo de la pestaña Wiki.',descS:'Revisa las fotos enviadas. Apruébalas para publicarlas o recházalas para ocultarlas.',addM:'Agregar una reunión',editM:'Editar reunión',allM:'Reuniones publicadas',addW:'Agregar un artículo',editW:'Editar artículo',allW:'Todos los artículos',editS:'Editar envío',review:'En espera de revisión',allS:'Todos los envíos'});
Object.assign(A.zh.ad,{descM:'发布市议会会议摘要，并关联相关的百科文章。',descW:'创建和编辑百科标签页中的通俗文章。',descS:'审核用户提交的照片。通过即发布，拒绝即隐藏。',addM:'添加会议',editM:'编辑会议',allM:'已发布的会议',addW:'添加百科文章',editW:'编辑百科文章',allW:'全部百科文章',editS:'编辑投稿',review:'待审核',allS:'全部投稿'});
Object.assign(A.tl.ad,{descM:'Mag-post ng buod ng pulong ng konseho, saka i-link ang mga kaugnay na artikulo ng wiki.',descW:'Gumawa at mag-edit ng mga simpleng artikulo sa tab na Wiki.',descS:'Suriin ang mga isinumiteng larawan. Aprubahan para ilathala, tanggihan para itago.',addM:'Magdagdag ng pulong',editM:'I-edit ang pulong',allM:'Mga nai-post na pulong',addW:'Magdagdag ng artikulo',editW:'I-edit ang artikulo',allW:'Lahat ng artikulo',editS:'I-edit ang isinumite',review:'Naghihintay ng pagsusuri',allS:'Lahat ng isinumite'});
Object.assign(A.ko.ad,{descM:'시의회 회의 요약을 올리고 관련 위키 글을 연결하세요.',descW:'위키 탭에 표시되는 쉬운 설명 글을 만들고 편집하세요.',descS:'제출된 사진을 검토하세요. 승인하면 게시되고 거절하면 숨겨집니다.',addM:'회의 추가',editM:'회의 편집',allM:'게시된 회의',addW:'위키 글 추가',editW:'위키 글 편집',allW:'모든 위키 글',editS:'제출물 편집',review:'검토 대기 중',allS:'모든 제출물'});
Object.assign(A.hi.ad,{descM:'परिषद की बैठक का सारांश पोस्ट करें, फिर उससे जुड़े विकी लेख जोड़ें।',descW:'विकी टैब में दिखने वाले आसान भाषा के लेख बनाएँ और संपादित करें।',descS:'भेजी गई तस्वीरों की समीक्षा करें। प्रकाशित करने के लिए स्वीकृत करें, छिपाने के लिए अस्वीकार करें।',addM:'बैठक जोड़ें',editM:'बैठक संपादित करें',allM:'पोस्ट की गई बैठकें',addW:'विकी लेख जोड़ें',editW:'विकी लेख संपादित करें',allW:'सभी विकी लेख',editS:'सबमिशन संपादित करें',review:'समीक्षा की प्रतीक्षा में',allS:'सभी सबमिशन'});
Object.assign(A.en.ad,{urlL:'Link:',dupTitle:'An article with this title already exists.',badTitle:'The title needs at least one letter or number.'});
Object.assign(A.es.ad,{urlL:'Enlace:',dupTitle:'Ya existe un artículo con este título.',badTitle:'El título necesita al menos una letra o un número.'});
Object.assign(A.zh.ad,{urlL:'链接：',dupTitle:'已存在同名文章。',badTitle:'标题至少需要一个字母或数字。'});
Object.assign(A.tl.ad,{urlL:'Link:',dupTitle:'May artikulo na may ganitong pamagat.',badTitle:'Kailangan ng pamagat ng kahit isang titik o numero.'});
Object.assign(A.ko.ad,{urlL:'링크:',dupTitle:'같은 제목의 글이 이미 있습니다.',badTitle:'제목에 글자나 숫자가 하나 이상 있어야 합니다.'});
Object.assign(A.hi.ad,{urlL:'लिंक:',dupTitle:'इस शीर्षक वाला लेख पहले से मौजूद है।',badTitle:'शीर्षक में कम से कम एक अक्षर या अंक होना चाहिए।'});
Object.assign(A.en.ad,{insImg:'Insert image',imgHelp:'Images go on their own line. You can move or delete the image line like any text.',imgUp:'Upload an image',imgBank:'Or pick a photo from the photo bank:',imgAltF:'Alt text (describe the image for people who can’t see it)',imgCapF:'Caption (optional)',insert:'Insert',imgNeed:'Choose an image and add alt text.'});
Object.assign(A.es.ad,{insImg:'Insertar imagen',imgHelp:'Las imágenes van en su propia línea. Puedes mover o borrar esa línea como cualquier texto.',imgUp:'Subir una imagen',imgBank:'O elige una foto del banco de fotos:',imgAltF:'Texto alternativo (describe la imagen para quien no puede verla)',imgCapF:'Pie de foto (opcional)',insert:'Insertar',imgNeed:'Elige una imagen y agrega texto alternativo.'});
Object.assign(A.zh.ad,{insImg:'插入图片',imgHelp:'图片单独占一行。可以像普通文字一样移动或删除这一行。',imgUp:'上传图片',imgBank:'或从照片库中选择：',imgAltF:'替代文字（为看不到图片的人描述图片）',imgCapF:'说明（可选）',insert:'插入',imgNeed:'请选择图片并填写替代文字。'});
Object.assign(A.tl.ad,{insImg:'Maglagay ng larawan',imgHelp:'Nasa sariling linya ang mga larawan. Maaari mong ilipat o burahin ang linyang iyon tulad ng ibang teksto.',imgUp:'Mag-upload ng larawan',imgBank:'O pumili ng larawan mula sa photo bank:',imgAltF:'Alt text (ilarawan ang larawan para sa hindi nakakakita nito)',imgCapF:'Caption (opsyonal)',insert:'Ilagay',imgNeed:'Pumili ng larawan at maglagay ng alt text.'});
Object.assign(A.ko.ad,{insImg:'이미지 삽입',imgHelp:'이미지는 한 줄을 따로 차지합니다. 다른 글처럼 그 줄을 옮기거나 지울 수 있습니다.',imgUp:'이미지 업로드',imgBank:'또는 사진 모음에서 고르세요:',imgAltF:'대체 텍스트 (이미지를 볼 수 없는 사람을 위한 설명)',imgCapF:'설명 (선택)',insert:'삽입',imgNeed:'이미지를 고르고 대체 텍스트를 입력하세요.'});
Object.assign(A.hi.ad,{insImg:'इमेज जोड़ें',imgHelp:'इमेज अपनी अलग पंक्ति में होती है। उस पंक्ति को किसी भी पाठ की तरह हटाया या खिसकाया जा सकता है।',imgUp:'इमेज अपलोड करें',imgBank:'या फ़ोटो बैंक से कोई तस्वीर चुनें:',imgAltF:'वैकल्पिक पाठ (जो इमेज नहीं देख सकते उनके लिए वर्णन)',imgCapF:'कैप्शन (वैकल्पिक)',insert:'जोड़ें',imgNeed:'इमेज चुनें और वैकल्पिक पाठ लिखें।'});
const LANGS=[['en','🇺🇸','English'],['es','🇪🇸','Español'],['zh','🇨🇳','中文'],['tl','🇵🇭','Tagalog'],['ko','🇰🇷','한국어'],['hi','🇮🇳','हिन्दी']];

const CATS=[{id:'roads',i:'road-horizon'},{id:'bridges',i:'bridge'},{id:'structures',i:'buildings'},{id:'transit',i:'bus'},{id:'parks',i:'tree'},{id:'zoning',i:'map-trifold'}];

const SEED_WIKI=[
{id:'complete-streets',cat:'roads',title:'Complete streets',short:'Streets designed to be safe for walking, biking, transit, and driving.',body:[
'A complete street is designed for everyone who uses it, not only people in cars. Depending on the location and traffic, the design can include sidewalks, bike lanes, crosswalks, bus stops, and curb ramps.',
'Many cities adopt complete streets policies so that road projects consider these users from the start. When a repaving or redesign is proposed, this framework is often behind changes such as protected bike lanes or narrower crossings.']},
{id:'curb-extension',cat:'roads',title:'Curb extension',short:'A sidewalk bump-out that shortens crossing distance and slows turning cars.',body:[
'A curb extension, also called a bump-out, extends the sidewalk into the parking lane at an intersection or midblock crossing. Pedestrians cross a shorter distance, and drivers have to make slower, tighter turns.',
'Extensions can also make room for benches, plantings, or bus stops, and they keep parked cars farther from the corner so drivers can see people waiting to cross.']},
{id:'road-diet',cat:'roads',title:'Road diet',short:'Reducing lanes to make room for bikes, parking, or wider sidewalks.',body:[
'A road diet reduces the number of travel lanes on a street, usually to make room for bike lanes, parking, turn lanes, or wider sidewalks. Many road diets keep the overall street width and simply re-stripe it.',
'Supporters point to fewer crashes and calmer traffic. Concerns about congestion on busy routes are common, so these changes are often measured before and after they are made.']},
{id:'footbridge',cat:'bridges',title:'Footbridge',short:'A bridge meant only for people walking or biking, often over roads or rail.',body:[
'A footbridge is built for pedestrians and cyclists, not cars. Footbridges often cross highways, railways, rivers, or creeks where a full road bridge would cost too much.',
'They can reconnect neighborhoods that a busy road or rail line divides. Their ramps or stairs must meet accessibility rules.']},
{id:'load-rating',cat:'bridges',title:'Load rating',short:'The maximum weight a bridge is rated to safely carry.',body:[
'A load rating is the maximum weight a bridge is engineered and inspected to carry safely. Engineers calculate it from the bridge\'s design, materials, and condition.',
'When a rating drops, a bridge may be posted with weight limits and heavy vehicles may need a detour. This is why repair schedules and detour maps often come with bridge projects.']},
{id:'mixed-use',cat:'structures',title:'Mixed-use',short:'A building with homes, shops, or offices together under one roof.',body:[
'A mixed-use building combines different functions in one structure. The most common version has shops or offices on the ground floor and homes above.',
'Mixed-use buildings let people walk to daily errands and keep street fronts active. Zoning rules decide where they are allowed and how large they can be.']},
{id:'setback',cat:'structures',title:'Setback',short:'The required distance between a building and the property line.',body:[
'A setback is the minimum distance a building must keep from a property line, street, or other edge of a lot. Setbacks leave room for sidewalks, landscaping, parking, light, and fire access.',
'Front, side, and rear setbacks are usually set separately, and the numbers change by zone. Planners often review them when a project asks for a variance.']},
{id:'bus-rapid-transit',cat:'transit',title:'Bus rapid transit',short:'Buses with dedicated lanes and platforms that behave more like a train.',body:[
'Bus rapid transit (BRT) runs buses in dedicated lanes, often from platforms that allow level boarding and fare payment before the bus arrives. Because buses avoid traffic and stop less often, service can feel closer to a train than a regular bus route.',
'BRT usually costs less to build than rail and can be added to existing streets.']},
{id:'headway',cat:'transit',title:'Headway',short:'The time between two buses or trains on the same route.',body:[
'Headway is the time between one bus or train and the next on the same route. A 10-minute headway means a vehicle arrives every 10 minutes.',
'Short headways make a route easier to use, because riders don\'t need to check a schedule. Planners use headway to compare service quality across routes.']},
{id:'pocket-park',cat:'parks',title:'Pocket park',short:'A very small public park built on a leftover or vacant lot.',body:[
'A pocket park is a very small public open space, often built on a vacant or leftover lot. It may have benches, planting beds, a few trees, or a play feature.',
'Pocket parks can be quick and inexpensive to create. They give neighborhoods shade and a place to rest where no larger park is nearby.']},
{id:'green-infrastructure',cat:'parks',title:'Green infrastructure',short:'Plants and soil used to soak up stormwater and cool neighborhoods.',body:[
'Green infrastructure uses plants, soil, and other natural features to manage stormwater and cool neighborhoods. Examples include rain gardens, bioswales, green roofs, and street trees.',
'Instead of sending rainwater straight into storm drains, these features let it soak into the ground, which can reduce flooding and heat in dense areas.']},
{id:'zoning',cat:'zoning',title:'Zoning',short:'Local rules that say what can be built where, and how big.',body:[
'Zoning is the set of local rules that controls what can be built on each piece of land and how large it can be. A zoning map divides the city into districts, such as residential, commercial, or industrial.',
'Each district has its own rules for uses, height, lot size, and parking. Changes to zoning are usually decided by the city council after a public hearing.']},
{id:'variance',cat:'zoning',title:'Variance',short:'Special permission to break a zoning rule for one property.',body:[
'A variance is permission to break a specific zoning rule for one property. Owners ask for one when a rule would create a real hardship for their lot, such as an unusual shape or a building that needs to sit closer to the street.',
'Variances are usually decided case by case, and neighbors often get a chance to comment.']}
];

const IMG={
'complete-streets':{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Protected_bike_lane_on_William_Street_near_Flinders_Street%2C_Melbourne.jpg/1280px-Protected_bike_lane_on_William_Street_near_Flinders_Street%2C_Melbourne.jpg',credit:'Philip Mallis, CC BY-SA 2.0, via Wikimedia Commons'},
'curb-extension':{src:'https://upload.wikimedia.org/wikipedia/commons/2/2e/Curb_extensions_at_midblock_crosswalk.jpg',credit:'Richard Drdul, CC BY-SA 2.0, via Wikimedia Commons'},
'road-diet':{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Pop-up_protected_bike_lane_and_protected_intersection.jpg/1280px-Pop-up_protected_bike_lane_and_protected_intersection.jpg',credit:'nickfalbo, CC BY-SA 2.0, via Wikimedia Commons'},
'footbridge':{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/University_of_North_Texas_September_2015_40_%28pedestrian_bridge%29.jpg/1280px-University_of_North_Texas_September_2015_40_%28pedestrian_bridge%29.jpg',credit:'Michael Barera, CC BY-SA 4.0, via Wikimedia Commons'},
'load-rating':{src:'https://upload.wikimedia.org/wikipedia/commons/2/2f/GWR_bridge_weight_limit_sign_-_geograph.org.uk_-_6843191.jpg',credit:'Mr Red, CC BY-SA 2.0, via Wikimedia Commons'},
'mixed-use':{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Rex26_Apartments_and_Aldi_-_Lyndale_Avenue%2C_Minneapolis_%2848979957807%29.jpg/1280px-Rex26_Apartments_and_Aldi_-_Lyndale_Avenue%2C_Minneapolis_%2848979957807%29.jpg',credit:'Tony Webster, CC BY-SA 2.0, via Wikimedia Commons'},
'bus-rapid-transit':{src:'https://upload.wikimedia.org/wikipedia/commons/4/4a/Van_Ness_Bus_Rapid_Transit_01.jpg',credit:'Mattsjc, CC BY-SA 4.0, via Wikimedia Commons'},
'headway':{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Bishopsgate_Threadneedle_Street_bus_stop_in_the_City_of_London_England.jpg/1280px-Bishopsgate_Threadneedle_Street_bus_stop_in_the_City_of_London_England.jpg',credit:'Acabashi, CC BY-SA 4.0, via Wikimedia Commons'},
'pocket-park':{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Pocket_park_in_Hollywood_2.jpg/1280px-Pocket_park_in_Hollywood_2.jpg',credit:'Downtowngal, CC BY-SA 3.0, via Wikimedia Commons'},
'green-infrastructure':{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Morning_after_a_rain_event_in_a_Southern_California_rain_garden_01.jpg/1280px-Morning_after_a_rain_event_in_a_Southern_California_rain_garden_01.jpg',credit:'Jengod, CC BY-SA 4.0, via Wikimedia Commons'},
'zoning':{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Guilford_County_W-S_protection_study_-_zoning_map_LOC_2007629478.jpg/1280px-Guilford_County_W-S_protection_study_-_zoning_map_LOC_2007629478.jpg',credit:'U.S. Soil Conservation Service / Library of Congress, public domain'}
};

let WIKI=SEED_WIKI.map(w=>({...w,img:IMG[w.id]||null}));

Object.assign(A.en,{skip:'Skip to content',offline:'You appear to be offline. Try again when connected.',limit:'Too many submissions are waiting for review. Please try again later.'});
Object.assign(A.es,{skip:'Saltar al contenido',offline:'Parece que no tienes conexión. Inténtalo de nuevo cuando te conectes.',limit:'Hay demasiados envíos en espera de revisión. Inténtalo más tarde.'});
Object.assign(A.hi,{skip:'सामग्री पर जाएँ',offline:'आप ऑफ़लाइन लगते हैं। कनेक्ट होने पर फिर कोशिश करें।',limit:'समीक्षा के लिए बहुत सारे योगदान लंबित हैं। कृपया बाद में कोशिश करें।'});
Object.assign(A.tl,{skip:'Lumaktaw sa nilalaman',offline:'Mukhang offline ka. Subukan muli kapag nakakonekta.',limit:'Masyadong maraming nakabinbing ambag. Subukan muli mamaya.'});
Object.assign(A.ko,{skip:'본문으로 건너뛰기',offline:'오프라인 상태인 것 같습니다. 연결된 후 다시 시도하세요.',limit:'검토 대기 중인 제출이 너무 많습니다. 나중에 다시 시도하세요.'});
Object.assign(A.zh,{skip:'跳到内容',offline:'你似乎已离线。联网后请重试。',limit:'待审核的投稿过多，请稍后再试。'});
Object.assign(A.en,{photoHint:'Large photos are resized automatically. Photos are reviewed before they appear.',titleEx:'Example: Main Street bike lane',capEx:'Where was it taken? What stands out?',emptyHint:'Meeting summaries show up here once they are posted. In the meantime, learn the terms in the Wiki.',noneHint:'Try a different word or switch to All.',firstPhoto:'No photos yet. Be the first to share one.'});
Object.assign(A.es,{photoHint:'Las fotos grandes se reducen automáticamente. Las fotos se revisan antes de publicarse.',titleEx:'Ejemplo: Ciclovía de Main Street',capEx:'¿Dónde se tomó? ¿Qué destaca?',emptyHint:'Los resúmenes de las reuniones aparecerán aquí cuando se publiquen. Mientras tanto, aprende los términos en la Wiki.',noneHint:'Prueba con otra palabra o elige Todo.',firstPhoto:'Aún no hay fotos. Sé el primero en compartir una.'});
Object.assign(A.hi,{photoHint:'बड़ी तस्वीरें अपने-आप छोटी कर दी जाती हैं। प्रकाशित होने से पहले तस्वीरों की समीक्षा की जाती है।',titleEx:'उदाहरण: मेन स्ट्रीट की बाइक लेन',capEx:'कहाँ ली गई? क्या खास है?',emptyHint:'बैठकों के सारांश पोस्ट होने पर यहाँ दिखेंगे। तब तक विकी में शब्द सीखें।',noneHint:'दूसरा शब्द आज़माएँ या "सभी" चुनें।',firstPhoto:'अभी कोई तस्वीर नहीं। पहली तस्वीर आप साझा करें।'});
Object.assign(A.tl,{photoHint:'Awtomatikong pinaliliit ang malalaking larawan. Sinusuri ang mga larawan bago lumabas.',titleEx:'Halimbawa: Bike lane sa Main Street',capEx:'Saan kinunan? Ano ang kapansin-pansin?',emptyHint:'Lalabas dito ang mga buod ng pulong kapag nai-post na. Samantala, alamin ang mga termino sa Wiki.',noneHint:'Subukan ang ibang salita o piliin ang Lahat.',firstPhoto:'Wala pang larawan. Ikaw ang unang magbahagi.'});
Object.assign(A.ko,{photoHint:'큰 사진은 자동으로 크기가 줄어듭니다. 사진은 검토 후 게시됩니다.',titleEx:'예: 메인 스트리트 자전거 도로',capEx:'어디에서 찍었나요? 눈에 띄는 점은?',emptyHint:'회의 요약은 게시되면 여기에 표시됩니다. 그동안 위키에서 용어를 알아보세요.',noneHint:'다른 단어를 입력하거나 전체를 선택해 보세요.',firstPhoto:'아직 사진이 없습니다. 첫 사진을 공유해 주세요.'});
Object.assign(A.zh,{photoHint:'大图片会自动缩小。照片审核后才会显示。',titleEx:'例如：主街自行车道',capEx:'在哪里拍的？有什么特别之处？',emptyHint:'会议摘要发布后会显示在这里。在此期间，可以在百科中了解相关术语。',noneHint:'换个词试试，或选择“全部”。',firstPhoto:'还没有图片。来分享第一张吧。'});
Object.assign(A.en,{share:'Share',copied:'Link copied',topicF:'Topic',big:'Photo must be an image under 5 MB.'});
Object.assign(A.es,{share:'Compartir',copied:'Enlace copiado',topicF:'Tema',big:'La foto debe ser una imagen de menos de 5 MB.'});
Object.assign(A.hi,{share:'साझा करें',copied:'लिंक कॉपी हो गया',topicF:'विषय',big:'फ़ोटो 5 MB से छोटी इमेज होनी चाहिए।'});
Object.assign(A.tl,{share:'Ibahagi',copied:'Nakopya ang link',topicF:'Paksa',big:'Dapat larawan na wala pang 5 MB.'});
Object.assign(A.ko,{share:'공유',copied:'링크 복사됨',topicF:'주제',big:'5MB 미만의 이미지여야 합니다.'});
Object.assign(A.zh,{share:'分享',copied:'链接已复制',topicF:'主题',big:'照片必须是小于 5 MB 的图片。'});
Object.assign(A.en,{addPhoto:'Add photo',jumpTo:'Jump to {x}'});
Object.assign(A.es,{addPhoto:'Añadir foto',jumpTo:'Ir a {x}'});
Object.assign(A.hi,{addPhoto:'फ़ोटो जोड़ें',jumpTo:'{x} पर जाएँ'});
Object.assign(A.tl,{addPhoto:'Magdagdag ng larawan',jumpTo:'Pumunta sa {x}'});
Object.assign(A.ko,{addPhoto:'사진 추가',jumpTo:'{x}(으)로 이동'});
Object.assign(A.zh,{addPhoto:'添加照片',jumpTo:'跳到{x}'});
Object.assign(A.en,{'contribute-articles':"Contribute articles",artBody:"Write a short article about a street, bridge, stop, park, or planning idea. An admin reviews it before it appears in the wiki.",shortF:"Short description",shortEx:"One or two sentences that sum up the article",artBodyF:"Article text",heroF:"Hero image",heroHint:"Upload one image or pick an existing photo. Large images are resized automatically.",heroNeed:"Add a hero image: upload one or pick an existing photo.",artThanks:"Thank you. We received your article. It will appear once it has been reviewed.",artRelHint:"Pick up to 3 articles readers might want to read next."});
Object.assign(A.en.ad,{artsT:"Articles",descA:"Articles submitted by neighbors. Approving one publishes it to the wiki.",viewArt:"View article"});
Object.assign(A.es,{'contribute-articles':"Aportar artículos",artBody:"Escribe un artículo corto sobre una calle, un puente, una parada, un parque o una idea de planificación. Un administrador lo revisa antes de que aparezca en la wiki.",shortF:"Descripción corta",shortEx:"Una o dos frases que resuman el artículo",artBodyF:"Texto del artículo",heroF:"Imagen principal",heroHint:"Sube una imagen o elige una foto existente. Las imágenes grandes se reducen automáticamente.",heroNeed:"Añade una imagen principal: sube una o elige una foto existente.",artThanks:"Gracias. Recibimos tu artículo. Aparecerá cuando sea revisado.",artRelHint:"Elige hasta 3 artículos que los lectores podrían querer leer después."});
Object.assign(A.es.ad,{artsT:"Artículos",descA:"Artículos enviados por vecinos. Al aprobar uno, se publica en la wiki.",viewArt:"Ver artículo"});
Object.assign(A.hi,{'contribute-articles':"लेख जोड़ें",artBody:"किसी सड़क, पुल, स्टॉप, पार्क या योजना के विचार पर एक छोटा लेख लिखें। विकी में दिखने से पहले एडमिन उसकी समीक्षा करते हैं।",shortF:"संक्षिप्त विवरण",shortEx:"लेख का सार बताने वाले एक या दो वाक्य",artBodyF:"लेख का पाठ",heroF:"मुख्य इमेज",heroHint:"एक इमेज अपलोड करें या मौजूदा फ़ोटो चुनें। बड़ी इमेज अपने आप छोटी हो जाती हैं।",heroNeed:"मुख्य इमेज जोड़ें: अपलोड करें या मौजूदा फ़ोटो चुनें।",artThanks:"धन्यवाद। हमें आपका लेख मिल गया। समीक्षा के बाद वह दिखाई देगा।",artRelHint:"अधिकतम 3 ऐसे लेख चुनें जो पाठक आगे पढ़ना चाहें।"});
Object.assign(A.hi.ad,{artsT:"लेख",descA:"पड़ोसियों के भेजे लेख। मंज़ूर करने पर वह विकी में प्रकाशित हो जाता है।",viewArt:"लेख देखें"});
Object.assign(A.tl,{'contribute-articles':"Mag-ambag ng artikulo",artBody:"Sumulat ng maikling artikulo tungkol sa kalye, tulay, hintuan, parke, o ideya sa pagpaplano. Rerepasuhin ito ng admin bago lumabas sa wiki.",shortF:"Maikling paglalarawan",shortEx:"Isa o dalawang pangungusap na naglalagom ng artikulo",artBodyF:"Teksto ng artikulo",heroF:"Pangunahing larawan",heroHint:"Mag-upload ng isang larawan o pumili ng umiiral na larawan. Awtomatikong pinaliliit ang malalaking larawan.",heroNeed:"Magdagdag ng pangunahing larawan: mag-upload o pumili ng umiiral na larawan.",artThanks:"Salamat. Natanggap namin ang iyong artikulo. Lalabas ito kapag nasuri na.",artRelHint:"Pumili ng hanggang 3 artikulong maaaring basahin ng mga mambabasa pagkatapos."});
Object.assign(A.tl.ad,{artsT:"Mga artikulo",descA:"Mga artikulong isinumite ng mga kapitbahay. Kapag inaprubahan, ilalathala ito sa wiki.",viewArt:"Tingnan ang artikulo"});
Object.assign(A.ko,{'contribute-articles':"글 기고하기",artBody:"거리, 다리, 정류장, 공원 또는 도시계획 아이디어에 대한 짧은 글을 써 주세요. 위키에 올라가기 전에 관리자가 검토합니다.",shortF:"짧은 설명",shortEx:"글을 요약하는 한두 문장",artBodyF:"글 본문",heroF:"대표 이미지",heroHint:"이미지를 업로드하거나 기존 사진을 고르세요. 큰 이미지는 자동으로 줄어듭니다.",heroNeed:"대표 이미지를 추가하세요. 업로드하거나 기존 사진을 고르세요.",artThanks:"감사합니다. 글을 받았습니다. 검토 후 게시됩니다.",artRelHint:"독자가 이어서 읽으면 좋을 글을 최대 3개 고르세요."});
Object.assign(A.ko.ad,{artsT:"글",descA:"이웃이 보낸 글입니다. 승인하면 위키에 게시됩니다.",viewArt:"글 보기"});
Object.assign(A.zh,{'contribute-articles':"投稿文章",artBody:"写一篇关于街道、桥梁、站点、公园或规划想法的短文。管理员审核后才会出现在百科中。",shortF:"简短说明",shortEx:"用一两句话概括文章",artBodyF:"文章正文",heroF:"主图",heroHint:"上传一张图片或选择已有照片。大图会自动缩小。",heroNeed:"请添加主图：上传一张或选择已有照片。",artThanks:"谢谢。我们已收到你的文章，审核后会显示。",artRelHint:"最多选择 3 篇读者接下来可能想读的文章。"});
Object.assign(A.en,{heroBrowse:"Browse photo bank",bankT:"Photo bank",bankHint:"Tap a photo to select it.",bankUse:"Use selected photo"});
Object.assign(A.es,{heroBrowse:"Explorar el banco de fotos",bankT:"Banco de fotos",bankHint:"Toca una foto para seleccionarla.",bankUse:"Usar la foto seleccionada"});
Object.assign(A.hi,{heroBrowse:"फ़ोटो बैंक देखें",bankT:"फ़ोटो बैंक",bankHint:"चुनने के लिए किसी फ़ोटो पर टैप करें।",bankUse:"चुनी हुई फ़ोटो इस्तेमाल करें"});
Object.assign(A.tl,{heroBrowse:"Tingnan ang photo bank",bankT:"Photo bank",bankHint:"I-tap ang larawan para piliin ito.",bankUse:"Gamitin ang napiling larawan"});
Object.assign(A.ko,{heroBrowse:"사진 보관함 열기",bankT:"사진 보관함",bankHint:"사진을 눌러 선택하세요.",bankUse:"선택한 사진 사용"});
Object.assign(A.zh,{heroBrowse:"浏览照片库",bankT:"照片库",bankHint:"点击照片即可选中。",bankUse:"使用所选照片"});
Object.assign(A.en,{heroBrowse:'Choose from photo bank',bankHint:'Tap photos to select them. The first one you pick is the hero image.',bankUse:'Use selected photos',bankUseN:'Use {n} selected',heroBadge:'Hero image',heroMake:'Make hero',heroRm:'Remove {x}',heroMulti:'The hero image is shown at the top. The other photos appear in the article’s photo gallery.'});
Object.assign(A.es,{heroBrowse:'Elegir del banco de fotos',bankHint:'Toca las fotos para seleccionarlas. La primera que elijas será la imagen principal.',bankUse:'Usar las fotos seleccionadas',bankUseN:'Usar {n} seleccionadas',heroBadge:'Imagen principal',heroMake:'Hacer principal',heroRm:'Quitar {x}',heroMulti:'La imagen principal aparece arriba. Las demás fotos aparecen en la galería del artículo.'});
Object.assign(A.hi,{heroBrowse:'फ़ोटो बैंक से चुनें',bankHint:'चुनने के लिए तस्वीरों पर टैप करें। पहली चुनी गई तस्वीर मुख्य इमेज होगी।',bankUse:'चुनी गई तस्वीरें इस्तेमाल करें',bankUseN:'{n} चुनी गई इस्तेमाल करें',heroBadge:'मुख्य इमेज',heroMake:'मुख्य बनाएँ',heroRm:'{x} हटाएँ',heroMulti:'मुख्य इमेज सबसे ऊपर दिखती है। बाकी तस्वीरें लेख की फ़ोटो गैलरी में दिखती हैं।'});
Object.assign(A.tl,{heroBrowse:'Pumili mula sa photo bank',bankHint:'I-tap ang mga larawan para piliin. Ang una mong pipiliin ang magiging pangunahing larawan.',bankUse:'Gamitin ang mga napili',bankUseN:'Gamitin ang {n} napili',heroBadge:'Pangunahing larawan',heroMake:'Gawing pangunahin',heroRm:'Alisin ang {x}',heroMulti:'Nasa itaas ang pangunahing larawan. Nasa photo gallery ng artikulo ang iba pang larawan.'});
Object.assign(A.ko,{heroBrowse:'사진 보관함에서 고르기',bankHint:'사진을 눌러 선택하세요. 처음 고른 사진이 대표 이미지가 됩니다.',bankUse:'선택한 사진 사용',bankUseN:'{n}장 사용',heroBadge:'대표 이미지',heroMake:'대표로 지정',heroRm:'{x} 삭제',heroMulti:'대표 이미지는 맨 위에, 나머지 사진은 글의 사진 모음에 표시됩니다.'});
Object.assign(A.zh,{heroBrowse:'从照片库选择',bankHint:'点击照片即可选择。第一张选中的照片为主图。',bankUse:'使用所选照片',bankUseN:'使用 {n} 张所选照片',heroBadge:'主图',heroMake:'设为主图',heroRm:'移除 {x}',heroMulti:'主图显示在顶部，其他照片显示在文章的照片区。'});
Object.assign(A.zh.ad,{artsT:"文章",descA:"邻居提交的文章。批准后会发布到百科。",viewArt:"查看文章"});
Object.assign(A.en,{forgot:'Forgot password?',resetT:'Reset password',resetBody:"Enter your email and we'll send you a link to set a new password.",resetBtn:'Send reset link',resetSent:'If an account uses that email, a reset link is on its way.',backIn:'Back to sign in',newPwT:'Set a new password',savePw:'Save password',pwSaved:'Password updated.',needAcct:'Sign in or create a free account to contribute. Accounts help keep spam out.'});
Object.assign(A.es,{forgot:'¿Olvidaste tu contraseña?',resetT:'Restablecer contraseña',resetBody:'Escribe tu correo y te enviaremos un enlace para crear una nueva contraseña.',resetBtn:'Enviar enlace',resetSent:'Si hay una cuenta con ese correo, el enlace va en camino.',backIn:'Volver a iniciar sesión',newPwT:'Crear una nueva contraseña',savePw:'Guardar contraseña',pwSaved:'Contraseña actualizada.',needAcct:'Inicia sesión o crea una cuenta gratuita para contribuir. Las cuentas ayudan a evitar el spam.'});
Object.assign(A.hi,{forgot:'पासवर्ड भूल गए?',resetT:'पासवर्ड रीसेट करें',resetBody:'अपना ईमेल डालें, हम नया पासवर्ड बनाने के लिए एक लिंक भेजेंगे।',resetBtn:'रीसेट लिंक भेजें',resetSent:'अगर इस ईमेल से कोई खाता है, तो रीसेट लिंक भेज दिया गया है।',backIn:'साइन इन पर वापस जाएँ',newPwT:'नया पासवर्ड बनाएँ',savePw:'पासवर्ड सहेजें',pwSaved:'पासवर्ड बदल गया।',needAcct:'योगदान देने के लिए साइन इन करें या मुफ़्त खाता बनाएँ। खातों से स्पैम रोकने में मदद मिलती है।'});
Object.assign(A.tl,{forgot:'Nakalimutan ang password?',resetT:'I-reset ang password',resetBody:'Ilagay ang email mo at magpapadala kami ng link para gumawa ng bagong password.',resetBtn:'Ipadala ang reset link',resetSent:'Kung may account na gumagamit ng email na iyon, papunta na ang reset link.',backIn:'Bumalik sa pag-sign in',newPwT:'Gumawa ng bagong password',savePw:'I-save ang password',pwSaved:'Na-update ang password.',needAcct:'Mag-sign in o gumawa ng libreng account para makapag-ambag. Nakakatulong ang mga account na pigilan ang spam.'});
Object.assign(A.ko,{forgot:'비밀번호를 잊으셨나요?',resetT:'비밀번호 재설정',resetBody:'이메일을 입력하면 새 비밀번호를 설정할 링크를 보내 드립니다.',resetBtn:'재설정 링크 보내기',resetSent:'해당 이메일로 가입된 계정이 있으면 재설정 링크가 발송됩니다.',backIn:'로그인으로 돌아가기',newPwT:'새 비밀번호 설정',savePw:'비밀번호 저장',pwSaved:'비밀번호가 변경되었습니다.',needAcct:'기여하려면 로그인하거나 무료 계정을 만드세요. 계정은 스팸을 막는 데 도움이 됩니다.'});
Object.assign(A.zh,{forgot:'忘记密码？',resetT:'重置密码',resetBody:'输入你的邮箱，我们会发送一个设置新密码的链接。',resetBtn:'发送重置链接',resetSent:'如果该邮箱有对应账户，重置链接已发送。',backIn:'返回登录',newPwT:'设置新密码',savePw:'保存密码',pwSaved:'密码已更新。',needAcct:'登录或免费注册账户后即可投稿。账户有助于防止垃圾内容。'});
Object.assign(A.en,{tagTopic:"That's already a topic. Choose it under Topic instead."});
Object.assign(A.es,{tagTopic:'Eso ya es un tema. Elígelo en Tema.'});
Object.assign(A.hi,{tagTopic:'यह पहले से एक विषय है। इसे विषय में चुनें।'});
Object.assign(A.tl,{tagTopic:'Paksa na iyan. Piliin ito sa Paksa.'});
Object.assign(A.ko,{tagTopic:'이미 주제에 있는 단어입니다. 주제에서 선택하세요.'});
Object.assign(A.zh,{tagTopic:'这已经是一个主题了，请在“主题”中选择。'});
Object.assign(A.en,{myContrib:'Your contributions',noContrib:'Nothing yet. Photos and articles you send in will show up here with their review status.'});
Object.assign(A.es,{myContrib:'Tus aportes',noContrib:'Todavía nada. Las fotos y artículos que envíes aparecerán aquí con su estado de revisión.'});
Object.assign(A.hi,{myContrib:'आपके योगदान',noContrib:'अभी कुछ नहीं। आपकी भेजी तस्वीरें और लेख समीक्षा की स्थिति के साथ यहाँ दिखेंगे।'});
Object.assign(A.tl,{myContrib:'Iyong mga ambag',noContrib:'Wala pa. Lalabas dito ang mga larawan at artikulong ipinadala mo, kasama ang status ng pagsusuri.'});
Object.assign(A.ko,{myContrib:'내 기여',noContrib:'아직 없습니다. 보낸 사진과 글이 검토 상태와 함께 여기에 표시됩니다.'});
Object.assign(A.zh,{myContrib:'我的投稿',noContrib:'还没有投稿。你提交的照片和文章会和审核状态一起显示在这里。'});
const ICON={council:'bank',photos:'camera',wiki:'book-open'};
const PICON={account:'user',contribute:'upload-simple','contribute-articles':'article',admin:'shield-check',access:'eye',about:'info',faq:'question'};
const SECTIONS=['council','photos','wiki'];
const PAGES=['account','contribute','contribute-articles','admin','access','about','faq'];
const $=id=>document.getElementById(id);
const app=$('app'),tabs=$('tabs'),back=$('back'),brand=$('brand'),drawer=$('drawer'),scrim=$('scrim'),menuBtn=$('menuBtn'),langBtn=$('langBtn'),langMenu=$('langMenu'),flag=$('flag');

const pick=()=>{try{return localStorage.getItem('remember')==='0'?sessionStorage:localStorage}catch{return sessionStorage}};
const sbStore={getItem:k=>pick().getItem(k),setItem:(k,v)=>pick().setItem(k,v),removeItem:k=>{try{localStorage.removeItem(k);sessionStorage.removeItem(k)}catch{}}};
const sb=window.supabase&&window.SB&&SB.url&&SB.key?supabase.createClient(SB.url,SB.key,{auth:{storage:sbStore}}):null;

let lang='en';
let cur='council';
let page='';
let user=null;
let isAdmin=false;
let ready=!sb;
let store=null;
let authMode='in';
let nextPage='';
const gate=t=>{if(!sb||user)return false;app.innerHTML=`<div class="page"><h1>${t[page]}</h1>${ready?`<p>${t.needAcct}</p><a class="btn solid" href="#account">${ic('user')}${t.signin}</a>`:`<div class="none">${t.loading}</div>`}</div>`;nextPage=page;return true};
let tokn=0;
let hNow='',hPrev='';
let first=true;
try{lang=localStorage.getItem('lang')||'en'}catch{}
if(!L[lang])lang='en';

const T=()=>({...L[lang],...A[lang]});
const ic=n=>`<i class="ph ph-${n}"></i>`;
const blankOk=f=>{for(const i of f.querySelectorAll('input[required]:not([type=file]),textarea[required]'))if(!i.value.trim())i.value='';return f.reportValidity()};
const iconOf=id=>id==='all'?'images':CATS.find(c=>c.id===id).i;
const nameOf=id=>L[lang].cats[id==='all'?6:CATS.findIndex(c=>c.id===id)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const thumbUrl=(u,w)=>{
const m=String(u).match(/^https:\/\/(?:thumb|upload)\.wikimedia\.org\/wikipedia\/commons\/(?:thumb\/)?([0-9a-f]\/[0-9a-f]{2}\/[^/]+\.(?:jpe?g|png))(?:\/\d+px-[^/]+)?$/i);
return m?`https://upload.wikimedia.org/wikipedia/commons/thumb/${m[1]}/${w}px-${m[1].split('/')[2]}`:u;
};
const pic=(u,w,alt,extra)=>`<img src="${esc(thumbUrl(u,w))}" data-o="${esc(u)}" onload="this.classList.add('in')" onerror="this.onerror=null;this.src=this.dataset.o" alt="${esc(alt)}"${extra||''}>`;
const card=(i,t,s,b,href,src,cls,attr)=>{
const hl=cls&&cls.includes('h3')?'h3':cls&&cls.includes('res')?'h2':'h3';
const inner=`<div class="thumb">${src?pic(src,500,'',' loading="lazy"'):ic(i)}</div><div class="txt"><${hl}>${esc(t)}</${hl}>${s?`<small>${esc(s)}</small>`:''}${b?`<p>${esc(b)}</p>`:''}</div>`;
const c='card'+(cls?' '+cls:'');
const cc=CATS.find(x=>x.i===i);
const dc=cc?` data-c="${cc.id}"`:'';
return href?`<a class="${c}"${dc}${attr||''} href="${href}">${inner}</a>`:`<article class="${c}"${dc}${attr||''}>${inner}</article>`;
};
const outK=o=>/\bnot\b|defund|den(y|ied)|reject|fail|vote[sd]? down/i.test(o)?'no':/\b(approv|funded|pass|adopt)/i.test(o)?'yes':'wait';
console.assert(outK('Not approved')==='no'&&outK('Defunded')==='no'&&outK('Approved 5-2')==='yes'&&outK('Tabled pending funding')==='wait'&&outK('Bypassed')==='wait','outK');
const TL={en:'en',es:'es',hi:'hi',tl:'tl',ko:'ko',zh:'zh-CN'};
let TC={};
try{TC=JSON.parse(localStorage.getItem('tc')||'{}')}catch{}
const TX=s=>TC[lang+'|'+s]||s;
async function trOne(l,s){
const k=l+'|'+s;
if(TC[k])return;
const parts=[];
let cur='';
for(const x of s.split(/(?<=[.!?。！？])\s+/)){
if(cur&&(cur+' '+x).length>900){parts.push(cur);cur=x}else cur=cur?cur+' '+x:x;
}
if(cur)parts.push(cur);
try{
const out=await Promise.all(parts.map(async q=>{
const r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl='+TL[l]+'&dt=t&q='+encodeURIComponent(q));
const d=await r.json();
return d[0].map(x=>x[0]).join('');
}));
const t=out.join(' ').trim();
if(t)TC[k]=t;
}catch{}
}
const tried=new Set();
const saveTC=()=>{try{let s=JSON.stringify(TC);if(s.length>900000){TC={};s='{}'}localStorage.setItem('tc',s)}catch{}};
async function prep(list){
const l=lang;
// in English only user text with non-ASCII letters (likely another language) is sent, which keeps the free translator under its rate limit
const all=l==='en'?list.filter(s=>USR.has(s)&&/[^\x00-\x7f]/.test(s)):[...list,...WIKI.map(w=>w.title)];
// each string is requested once per session, so a slow or rate-limited translator only delays the first render
const todo=[...new Set(all.filter(s=>s&&!TC[l+'|'+s]&&!tried.has(l+'|'+s)))];
if(!todo.length)return;
todo.forEach(s=>tried.add(l+'|'+s));
let i=0;
const worker=async()=>{while(i<todo.length)await trOne(l,todo[i++])};
const done=Promise.all(Array.from({length:6},worker)).then(saveTC);
// English only translates the odd non-English submission, so it never holds up the page
if(l==='en')return;
app.innerHTML=`<div class="none">${T().loading}</div>`;
await Promise.race([done,new Promise(r=>setTimeout(r,6000))]);
saveTC();
}
const fmt=d=>{const[y,m,x]=d.split('-').map(Number);return new Intl.DateTimeFormat(lang,{year:'numeric',month:'long',day:'numeric'}).format(new Date(y,m-1,x))};

async function getData(force){
if(!sb)return{meetings:[],links:[],err:true};
if(store&&!force)return store;
const[m,l]=await Promise.all([
sb.from('meetings').select('*').order('meeting_date',{ascending:false}),
sb.from('meeting_articles').select('*')
]);
if(m.error||l.error)return{meetings:[],links:[],err:true};
store={meetings:m.data||[],links:l.data||[]};
return store;
}

let PUB=[],USR=new Set();
async function loadWiki(){
if(!sb)return;
const{data,error}=await sb.from('wiki_articles').select('*').order('title');
if(!error&&data)WIKI=data.map(r=>({id:r.id,cat:r.cat,title:r.title,short:r.short,related:r.related||[],photos:r.photos||[],tags:[...new Set((r.tags||[]).map(x=>x.toLowerCase()))].filter(x=>!isTopic(x)),body:r.body,img:r.img_src?{src:r.img_src,credit:r.img_credit||'',alt:r.img_alt||''}:null}));
const ph=await sb.from('submissions').select('title,caption,cat,photo_path,tags,related,lat,lng').eq('status','approved').order('created_at',{ascending:false});
const rows=ph.data||[];
const ext=p=>/^https?:\/\//.test(p||'');
const own=rows.filter(r=>!ext(r.photo_path));
const su=own.length?await sb.storage.from('submissions').createSignedUrls(own.map(r=>r.photo_path),3600):{data:[]};
const urls=new Map((su.data||[]).map(u=>[u.path,u.signedUrl]));
rows.filter(r=>ext(r.photo_path)).forEach(r=>urls.set(r.photo_path,r.photo_path));
PUB=rows.filter(r=>urls.get(r.photo_path)).map(r=>({path:r.photo_path,cat:r.cat||'all',t:r.title,b:r.caption||'',tags:[...new Set((r.tags||[]).map(x=>x.toLowerCase()))].filter(x=>!isTopic(x)),rel:r.related||[],s:urls.get(r.photo_path),lat:r.lat??null,lng:r.lng??null}));
USR=new Set(PUB.flatMap(p=>[p.t,p.b,...p.tags]));
}

async function loadUser(s){
user=s?s.user:null;
isAdmin=false;
if(user){
const{data}=await sb.from('profiles').select('is_admin').eq('id',user.id).maybeSingle();
isAdmin=!!(data&&data.is_admin);
try{
const r=await sb.from('user_prefs').select('a11y').eq('id',user.id).maybeSingle();
// newest change wins, so a setting made on this device isn't overwritten by older account prefs on reload
const sv=r.data&&r.data.a11y,lc=A11Y.stored()?A11Y.get():null;
if(sv&&Object.keys(sv).length&&(!lc||(sv.at||0)>(lc.at||0)))A11Y.load(sv);
else if(lc)A11Y.sync(lc);
}catch{}
}
}

function axHtml(keys){
const t=T(),p=A11Y.get();
const seg=(k,lab,o)=>`<h2 class="ax" id="p-${k}">${lab}</h2><div class="seg" role="group" aria-labelledby="p-${k}">`+o.map(([v,l])=>`<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(p[k])===String(v)}">${l}</button>`).join('')+`</div>`;
const chk=(k,l)=>`<label class="check"><input type="checkbox" data-k="${k}"${p[k]?' checked':''}>${l}</label>`;
const parts={
theme:()=>seg('theme',t.aTheme,[['auto',t.aAuto],['light',t.aLight],['dark',t.aDark]]),
size:()=>`<h2 class="ax" id="p-size">${t.aSize}</h2><div class="sl"><span class="sm" aria-hidden="true">A</span><div class="rg"><input type="range" min="0.875" max="1.5" step="0.125" value="${p.size==='auto'?parseFloat(getComputedStyle(document.documentElement).fontSize)/16:p.size}" aria-labelledby="p-size" aria-valuetext="${Math.round((p.size==='auto'?parseFloat(getComputedStyle(document.documentElement).fontSize)/16:p.size)*100)}%"><div class="tk" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div></div><span class="lg" aria-hidden="true">A</span></div><label class="check"><input type="checkbox" data-k="sizeAuto"${p.size==='auto'?' checked':''}>${t.aDevSize}</label>`,
contrast:()=>chk('contrast',t.aContrast),
motion:()=>chk('motion',t.aMotion),
marks:()=>chk('marks',t.aMarks),
cvd:()=>chk('cvd',t.aCvd)
};
return keys.map(k=>parts[k]()).join('');
}
function axBind(el){
el.addEventListener('click',e=>{
const b=e.target.closest('button[data-k]');
if(!b)return;
const v=b.dataset.v;
A11Y.set({[b.dataset.k]:v});
b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
});
el.addEventListener('input',e=>{
const r=e.target;
if(r.type!=='range')return;
A11Y.set({size:+r.value});
r.setAttribute('aria-valuetext',Math.round(r.value*100)+'%');
const cb=el.querySelector('[data-k=sizeAuto]');
if(cb)cb.checked=false;
});
el.addEventListener('change',e=>{
const k=e.target.dataset.k;
if(!k)return;
if(k==='sizeAuto'){const r=el.querySelector('input[type=range]'),c=A11Y.get();if(e.target.checked){A11Y.set({size:'auto',man:c.size==='auto'?c.man:c.size});r.value=parseFloat(getComputedStyle(document.documentElement).fontSize)/16}else{const v=+c.man||1;A11Y.set({size:v});r.value=v}r.setAttribute('aria-valuetext',Math.round(r.value*100)+'%')}
else A11Y.set({[k]:e.target.checked});
});
}
if(sb)A11Y.sync=p=>{if(user)sb.from('user_prefs').upsert({id:user.id,a11y:p}).then(()=>{},()=>{})};

const axHint=$('axHint');
let hintOn=true;
try{hintOn=!localStorage.getItem('axSeen')&&!A11Y.stored()}catch{}
function hideHint(){
hintOn=false;
axHint.hidden=true;
try{localStorage.setItem('axSeen','1')}catch{}
}
let hintAt=null;
function renderHint(){
const t=T();
if(hintOn&&hintAt===null)hintAt=location.hash;
else if(hintOn&&location.hash!==hintAt)hideHint();
axHint.hidden=!hintOn||page==='access';
$('axHintTxt').textContent=t.aHint;
$('axHintGo').textContent=t.aAdjust;
$('axHintNo').setAttribute('aria-label',t.aNo);$('axHintNo').title=t.aNo;
axHint.setAttribute('aria-label',t.access);
}
$('axHintGo').addEventListener('click',()=>{hideHint();location.hash='#access'});
$('axHintNo').addEventListener('click',hideHint);

const relOf=ids=>(ids||[]).map(id=>WIKI.find(w=>w.id===id)).filter(Boolean).map(w=>({id:w.id,title:TX(w.title)}));
const mkCom=p=>({t:TX(p.t),b:p.b?TX(p.b):'',s:p.s,user:true,tags:p.tags,cat:p.cat,rel:relOf(p.rel),lat:p.lat,lng:p.lng});
const slug=x=>String(x||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/g,'').slice(0,80);
const shrink=async f=>{
if(f.type==='image/gif')return f;
try{
const b=await createImageBitmap(f,{imageOrientation:'from-image'});
const k=Math.min(1,2000/Math.max(b.width,b.height));
const c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);
c.getContext('2d').drawImage(b,0,0,c.width,c.height);if(b.close)b.close();
const o=await new Promise(res=>c.toBlob(res,'image/jpeg',.85));
return o?new File([o],f.name.replace(/\.[^.]*$/,'')+'.jpg',{type:'image/jpeg'}):f;
}catch{return f}
};
const IMG_RE=/^!\[([^\]]*)\]\((\S+?)(?:\s+"([^"]*)")?\)$/;
const isImg=p=>IMG_RE.test(String(p).trim());
const imgSrc=u=>u.startsWith('photo:')?(PUB.find(p=>p.path===u.slice(6))||{}).s||'':/^https:\/\//.test(u)?u:'';
const paras=b=>(Array.isArray(b)?b:String(b||'').split(/\n\s*\n/)).map(x=>String(x).trim()).filter(Boolean);
const bodyText=b=>paras(b).flatMap(p=>{const m=p.match(IMG_RE);return m?[m[1],m[3]||''].filter(Boolean):[p]});
const plain=b=>paras(b).filter(p=>!isImg(p)).join('\n\n');
const renderBody=b=>paras(b).map(p=>{const m=p.match(IMG_RE);if(!m)return `<p>${esc(TX(p))}</p>`;const src=imgSrc(m[2]);if(!src)return '';const alt=TX(m[1]),cap=m[3]?TX(m[3]):'';return `<figure class="inl"><button type="button" class="inlb" data-src="${esc(src)}" data-t="${esc(cap||alt)}" aria-label="${esc(alt)}">${pic(src,960,alt,' loading="lazy"')}</button>${cap?`<figcaption>${esc(cap)}</figcaption>`:''}</figure>`}).join('');
const bindInl=el=>el.addEventListener('click',e=>{const b=e.target.closest('.inlb');if(b)showPhoto({t:b.dataset.t,s:b.dataset.src,b:''})});
const libs={};
const load=(src,css)=>libs[src]||(libs[src]=new Promise((ok,no)=>{if(css){const l=document.createElement('link');l.rel='stylesheet';l.href=css;document.head.appendChild(l)}const x=document.createElement('script');x.src=src;x.onload=ok;x.onerror=()=>{delete libs[src];no()};document.head.appendChild(x)}));
const useMap=()=>load('lib/leaflet.js?v=1','lib/leaflet.css?v=1');
const validLL=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a)<=90&&Math.abs(b)<=180;
const hasLoc=p=>p&&validLL(p.lat,p.lng);
const mapHref=ps=>{const l=ps.filter(hasLoc);if(!l.length)return '';const f=x=>x.toFixed(4),la=l.map(p=>+p.lat),ln=l.map(p=>+p.lng),b=[Math.min(...la),Math.min(...ln),Math.max(...la),Math.max(...ln)];return '#map/'+(b[0]===b[2]&&b[1]===b[3]?b.slice(0,2):b).map(f).join(',')};
const viewSw=on=>PUB.some(hasLoc)?`<div class="vsw">`+[['photos','squares-four',T().gridView],['map','map-trifold',T().mapView]].map(([h,i,l])=>`<a href="#${h}"${h===on?' aria-current="page"':''} aria-label="${esc(l)}" title="${esc(l)}">${ic(i)}</a>`).join('')+`</div>`:'';
const CITY=window.CITY||null;
let curMap=null;
const newMap=id=>{const t=T(),q=calm(),m=window.L.map(id,{zoomControl:false,zoomAnimation:!q,fadeAnimation:!q,markerZoomAnimation:!q});window.L.control.zoom({zoomInTitle:t.zIn,zoomOutTitle:t.zOut}).addTo(m);let bad=0,shown=false;window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).on('tileerror',()=>{if(++bad>=4&&!shown){shown=true;m.getContainer().insertAdjacentHTML('beforeend',`<p class="mapmsg" role="status">${esc(t.tilesErr)}</p>`)}}).on('tileload',()=>{bad=0}).addTo(m);return m};
const home=m=>CITY&&CITY.center?m.setView(CITY.center,CITY.zoom||12):m.setView([39.5,-98.35],4);
function pickLoc(cur,cb){
const t=T();
const d=document.createElement('dialog');d.id='mpd';d.setAttribute('aria-labelledby','mpdh');
d.innerHTML=`<div class="tgh"><h2 id="mpdh">${t.locPick}</h2><button class="btn icon" type="button" data-x aria-label="${esc(t.close)}">${ic('x')}</button></div><p class="hint">${t.mapPickT}</p><div class="pmap sm" id="mpm"></div><div class="row2"><button class="btn" type="button" data-x>${t.cancel}</button><button class="btn solid" type="button" id="mpok" disabled>${t.done}</button></div>`;
document.body.appendChild(d);
let m,pin=null;
d.addEventListener('close',()=>{if(m)m.remove();d.remove()});
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()});
d.showModal();
useMap().then(()=>{
if(!d.open)return;
m=newMap('mpm');
const put=ll=>{if(pin)pin.setLatLng(ll);else pin=window.L.marker(ll,{draggable:true,icon:window.L.divIcon({className:'pin',iconSize:[28,28],iconAnchor:[14,28]})}).addTo(m);$('mpok').disabled=false};
if(cur){m.setView([cur.lat,cur.lng],17);put([cur.lat,cur.lng])}else home(m);
m.on('click',e=>{if(m.getZoom()<15&&!pin)m.setView(e.latlng,Math.min(15,m.getZoom()+4));else put(e.latlng)});
$('mpok').onclick=()=>{const ll=pin.getLatLng().wrap();d.close();cb(ll.lat,ll.lng)};
}).catch(()=>{$('mpm').textContent=t.err});
}
const upErr=(m,t)=>/row-level|security|policy|rate/i.test(m)?t.slow:/mime|type/i.test(m)?t.fmt:/size|exceed/i.test(m)?t.big:t.err;
const share=async(title,t)=>{
const u=location.href;
if(navigator.share){try{await navigator.share({title,url:u})}catch{}return}
try{await navigator.clipboard.writeText(u);$('shr').firstChild.className='ph ph-check';$('shr').lastChild.textContent=t.copied}catch{}
};
const tile=(i,n)=>`<button class="shot" type="button" data-i="${n}">${pic(i.s,500,'',' loading="lazy"')}<span class="cap">${esc(i.t)}</span></button>`;
const bindGal=(el,list)=>el.addEventListener('click',e=>{const b=e.target.closest('.shot[data-i]');if(b)showPhoto(list[+b.dataset.i])});
// tags are stored lowercase; capitalize only for display
const tagL=x=>{const s=TX(x);return s.charAt(0).toLocaleUpperCase()+s.slice(1)};
const STARTER_TAGS=['accessibility','bike lanes','bus stops','crosswalks','flooding','historic','housing','lighting','parking','playground','rail','riverfront','sidewalks','stormwater','storefronts','street trees','traffic','vacant lot'];
const isTopic=x=>CATS.some(c=>c.id===x)||Object.values(L).some(l=>l.cats.slice(0,6).some(n=>n.toLowerCase()===x));
const tagCounts=cat=>{const m=new Map();[...PUB,...WIKI.map(w=>({cat:w.cat,tags:w.tags||[]}))].filter(p=>!cat||cat==='all'||p.cat===cat).forEach(p=>p.tags.forEach(x=>m.set(x,(m.get(x)||0)+1)));return m};
const byT=(a,b)=>a.t.localeCompare(b.t,lang,{sensitivity:'base',numeric:true});
function showPhoto(o){
let d=$('lb');
if(!d){
d=document.createElement('dialog');
d.id='lb';
document.body.appendChild(d);
d.addEventListener('click',e=>{if(e.target===d)d.close()});
}
const t=T();
d.setAttribute('aria-label',o.t);
d.innerHTML=`<button class="btn icon lbx" type="button" aria-label="${t.close}">${ic('x')}</button><div class="lbimg">${o.s?pic(o.s,1280,o.t):''}</div><div class="lbtx"><h2>${esc(o.t)}</h2>${o.user?`<p class="badge">${ic('user')}${esc(t.userSub)}</p>`:''}${o.b?`<p>${esc(o.b)}</p>`:''}${(o.cat&&o.cat!=='all')||(o.tags&&o.tags.length)?`<div class="tags">${o.cat&&o.cat!=='all'?`<a class="tag" href="#photos/${o.cat}">${esc(nameOf(o.cat))}</a>`:''}${(o.tags||[]).filter(x=>!isTopic(x)).map(x=>o.plain?`<span class="tag">${esc(tagL(x))}</span>`:`<a class="tag" href="#tag/${encodeURIComponent(x)}">${esc(tagL(x))}</a>`).join('')}</div>`:''}${o.rel&&o.rel.length?`<h3>${esc(t.relT)}</h3><div class="tags">${o.rel.map(x=>`<a class="tag" href="#wiki/${esc(x.id)}">${ic('book-open')}${esc(x.title)}</a>`).join('')}</div>`:''}${hasLoc(o)&&!o.plain?`<a class="btn" href="#map/${(+o.lat).toFixed(4)},${(+o.lng).toFixed(4)}">${ic('map-pin')}${t.onMap}</a>`:''}${hasLoc(o)&&o.plain?`<a class="btn" href="https://www.openstreetmap.org/?mlat=${o.lat}&mlon=${o.lng}#map=18/${o.lat}/${o.lng}" target="_blank" rel="noopener">${ic('map-pin')}${o.lat}, ${o.lng}</a>`:''}${o.meta?`<ul class="meta">${o.meta.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${o.h?`<a class="btn" href="${o.h}">${ic('book-open')}${esc(t.readArt)}</a>`:''}</div>`;
d.querySelector('.lbx').addEventListener('click',()=>d.close());
d.showModal();
}

const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.dataset.motion==='reduce';
function reveal(list){
if(calm()||!('IntersectionObserver' in window))return;
const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,j)=>{
const c=e.target;io.unobserve(c);
c.style.setProperty('--d',Math.min(j,5)*60+'ms');c.classList.add('in');
c.addEventListener('transitionend',()=>{c.classList.remove('rv','in');c.style.removeProperty('--d')},{once:true});
}),{rootMargin:'0px 0px -8% 0px'});
list.forEach(c=>{
if(c.getBoundingClientRect().top<innerHeight)return;
c.classList.add('rv');io.observe(c);
});
}

let undoT=null;
const tst=document.createElement('div');tst.id='tst';tst.setAttribute('role','status');tst.hidden=true;document.body.appendChild(tst);
const hideT=()=>{tst.hidden=true;tst.innerHTML=''};
function flushUndo(){if(!undoT)return;clearTimeout(undoT.tm);const c=undoT.commit;undoT=null;hideT();if(c)c()}
function toast(msg,undo,commit){
flushUndo();
const t=T();
tst.innerHTML=`<span>${esc(msg)}</span>`+(undo?`<button type="button" class="btn">${ic('arrow-counter-clockwise')}${t.undo}</button>`:'');
tst.hidden=false;
const arm=()=>{clearTimeout(undoT.tm);undoT.tm=setTimeout(flushUndo,7000)};
undoT={commit,tm:0};arm();
tst.onmouseenter=tst.onfocusin=()=>clearTimeout(undoT&&undoT.tm);
tst.onmouseleave=tst.onfocusout=e=>{if(undoT&&!tst.contains(e.relatedTarget))arm()};
if(undo)tst.querySelector('button').onclick=()=>{clearTimeout(undoT.tm);undoT=null;hideT();undo()};
}
addEventListener('pagehide',flushUndo);

let keep=null;
const refill=()=>{for(const[id,v]of keep||[]){const i=$(id);if(i){i.value=v;i.dispatchEvent(new Event(i.tagName==='SELECT'?'change':'input'))}}keep=null};
const tagField=t=>`<div class="field"><label for="ptag">${t.tagsF}</label><input type="text" id="ptag" maxlength="24" autocomplete="off" enterkeyhint="done" aria-describedby="ptg" placeholder="${esc(t.tagPh)}"><div id="ptl" class="tags"></div><div id="pts" class="sug"></div><small class="hint" id="ptg"></small></div>`;
// tag chips + suggestions for the contribute forms; get() also commits any half-typed tag
function tagInput(t){
let tags=[];
const tl=()=>{
$('ptl').innerHTML=tags.map((x,n)=>`<button type="button" class="tag rm" data-n="${n}" aria-label="${esc(t.rmTag.replace('{x}',tagL(x)))}">${esc(tagL(x))}${ic('x')}</button>`).join('');
$('ptg').textContent=t.tagHint.replace('{n}',5)+' · '+tags.length+'/5';
};
const addTag=raw=>{
let v=raw.trim().toLowerCase().replace(/\s+/g,' ').slice(0,24);
if(!v)return;
// typing a tag's translated name picks the stored tag, so it can't be added twice
v=[...STARTER_TAGS,...tagCounts().keys()].find(x=>x===v||TX(x).toLowerCase()===v)||v;
if(tags.includes(v))return;
if(isTopic(v)){$('ptg').textContent=t.tagTopic;$('ptg').classList.add('warn');return}
if(tags.length>=5){$('ptg').textContent=t.tagMax;$('ptg').classList.add('warn');return}
tags.push(v);$('ptg').classList.remove('warn');tl();
};
const ts=()=>{
const q=$('ptag').value.trim().toLowerCase();
const l=[...new Map([...STARTER_TAGS.map(x=>[x,0]),...tagCounts()])].filter(([x])=>!tags.includes(x)&&(!q||(x+' '+TX(x)).toLowerCase().includes(q))).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
$('pts').innerHTML=tags.length>=5?'':l.map(([x])=>`<button type="button" class="opt" data-t="${esc(x)}"><b>${esc(tagL(x))}</b></button>`).join('');
};
$('pts').addEventListener('pointerdown',e=>e.preventDefault());
$('pts').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){addTag(b.dataset.t);$('ptag').value='';ts()}});
$('ptag').addEventListener('input',ts);
$('ptag').addEventListener('focus',ts);
$('ptag').addEventListener('blur',()=>setTimeout(()=>{const p=$('pts');if(p)p.innerHTML=''},150));
tl();
$('ptag').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===','){e.preventDefault();$('ptag').value.split(',').forEach(addTag);$('ptag').value=''}});
$('ptag').addEventListener('input',e=>{const v=e.target.value;if(v.includes(',')){v.split(',').forEach(addTag);e.target.value=''}});
$('ptag').addEventListener('blur',e=>{addTag(e.target.value);e.target.value=''});
$('ptl').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(b){tags.splice(+b.dataset.n,1);$('ptg').classList.remove('warn');tl()}});
return{get:()=>{addTag($('ptag').value);$('ptag').value='';return tags},reset:()=>{tags=[];tl()}};
}
const views={
async council(){
const t=T(),tok=tokn;
app.innerHTML=`<h1>${t.recent}</h1><div class="none">${t.loading}</div>`;
const d=await getData();
if(tok!==tokn)return;
if(d.err){app.innerHTML=`<h1>${t.recent}</h1><div class="none" role="alert"><p>${t.loadErr}</p><button class="btn" id="rt" type="button">${ic('arrow-clockwise')}${t.retry}</button></div>`;$('rt').addEventListener('click',()=>views.council());return}
await prep(d.meetings.flatMap(m=>[m.title,plain(m.body),m.outcome]));
if(tok!==tokn)return;
const days=d.meetings.reduce((g,m)=>g.set(m.meeting_date,[...(g.get(m.meeting_date)||[]),m]),new Map());
app.innerHTML=`<h1>${t.recent}</h1>`+(d.meetings.length?[...days].map(([day,ms])=>`<section><h2 class="date">${fmt(day)}</h2>`+ms.map(m=>card('bank',TX(m.title),m.outcome?TX(m.outcome):'',TX(plain(m.body)),'#council/'+m.id,null,'lead',m.outcome?` data-out="${outK(m.outcome)}"`:'')).join('')+`</section>`).join(''):`<div class="none"><p>${t.empty}</p><p>${t.emptyHint}</p><a class="btn" href="#wiki">${ic('book-open')}${t.wiki}</a></div>`);
reveal(app.querySelectorAll('section .card,section .rel'));
},
async photos(tag,cat,skip){
const t=T(),tok=tokn;
cat=tag||!cat?'all':cat;
await prep([...PUB.flatMap(p=>[p.t,p.b,...p.tags]),...WIKI.filter(w=>w.img).flatMap(w=>[w.title,w.short])]);
if(tok!==tokn)return;
const com=PUB.map(mkCom);
const wk=WIKI.filter(w=>w.img&&w.id!==skip).map(w=>({t:TX(w.title),b:TX(w.short),s:w.img.src,tags:w.tags||[],cat:w.cat,h:'#wiki/'+w.id}));
const all=(tag?[...com,...wk].filter(p=>(p.tags||[]).includes(tag)):[...com,...wk].filter(p=>cat==='all'||p.cat===cat)).sort(byT);
const on=id=>!tag&&id===cat;
app.innerHTML=`<div class="th"><h1>${t.photos}</h1><a class="btn" href="#contribute">${ic('plus')}${t.addPhoto}</a></div><div class="fbar"><div class="chips" id="pch">`+['all',...CATS.map(c=>c.id)].map(id=>`<a class="chip${on(id)?' on':''}" href="#photos${id==='all'?'':'/'+id}"${on(id)?' aria-current="true"':''}>${nameOf(id)}</a>`).join('')+(tag?`<a class="chip on" id="tsel" href="#photos" aria-label="${esc(t.rmTag.replace('{x}',tagL(tag)))}">${ic('tag')}${esc(tagL(tag))}${ic('x')}</a>`:'')+(tagCounts('all').size?`<button class="chip" id="mt" type="button" aria-haspopup="dialog">${ic('sliders-horizontal')}${t.moreTags}</button>`:'')+`</div>${viewSw('photos')}</div>`+(all.length?`<div class="gal" id="gal">${all.map(tile).join('')}</div>`:tag||cat!=='all'?`<div class="none"><p>${tag?t.noTagged:t.noCat}</p><a class="btn" href="#photos">${ic('camera')}${t.photos}</a></div>`:`<div class="none"><p>${t.firstPhoto}</p><a class="btn" href="#contribute">${ic('upload-simple')}${t.contribute}</a></div>`);
const sel=$('tsel')||$('pch').querySelector('.on');if(sel)$('pch').scrollLeft=sel.offsetLeft-$('pch').offsetLeft-16;
const mt=$('mt');if(mt)mt.addEventListener('click',()=>tagPicker(tag));
const g=$('gal');
if(g)bindGal(g,all);
if(g)reveal(g.querySelectorAll('.shot'));
},
async map(focus){
const t=T(),tok=tokn;
await prep(PUB.flatMap(p=>[p.t,p.b,...p.tags]));
if(tok!==tokn)return;
document.title=t.mapT+' · Our Streets Trenton';
const pts=PUB.filter(hasLoc).map(mkCom);
app.innerHTML=`<div class="th"><h1>${t.mapT}</h1>${viewSw('map')}</div>`+(pts.length?`<div class="pmap" id="pmap" role="region" aria-label="${esc(t.mapLbl)}"></div>`:`<div class="none"><p>${t.noMap}</p><a class="btn" href="#photos">${ic('squares-four')}${t.gridView}</a></div>`);
if(!pts.length)return;
try{await useMap()}catch{$('pmap').textContent=t.err;return}
if(tok!==tokn)return;
const m=curMap=newMap('pmap');
const g=window.L.featureGroup(pts.map(p=>window.L.circleMarker([p.lat,p.lng],{radius:10,weight:3,color:'#fff',fillColor:getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#1b7a4a',fillOpacity:1}).on('click',()=>showPhoto(p)).bindTooltip(esc(p.t)))).addTo(m);
if(focus&&focus.length===4)m.fitBounds([[focus[0],focus[1]],[focus[2],focus[3]]],{padding:[48,48],maxZoom:16});else if(focus)m.setView(focus,16);else if(CITY&&CITY.center)home(m);else if(pts.length===1)m.setView([pts[0].lat,pts[0].lng],14);else m.fitBounds(g.getBounds(),{padding:[32,32],maxZoom:15});
},
async wiki(){
const t=T(),tok=tokn;
await prep(WIKI.flatMap(w=>[w.title,w.short]));
if(tok!==tokn)return;
const cs=CATS.filter(c=>WIKI.some(w=>w.cat===c.id));
app.innerHTML=`<h1>${t.guide}</h1><div class="chips">`+cs.map(c=>`<button class="chip jump" type="button" data-j="${c.id}" aria-label="${esc(t.jumpTo.replace('{x}',nameOf(c.id)))}">${nameOf(c.id)}${ic('arrow-down')}</button>`).join('')+`</div>`+cs.map(c=>
`<section id="cat-${c.id}" data-c="${c.id}"><div class="sh"><h2>${nameOf(c.id)}</h2><a class="more" href="#search-${c.id}">${t.more}${ic('caret-right')}</a></div><div class="row">`+
WIKI.filter(w=>w.cat===c.id).map(w=>card(c.i,TX(w.title),'',TX(w.short),'#wiki/'+w.id,w.img?.src,'media')).join('')+`</div></section>`).join('');
app.querySelector('.chips').addEventListener('click',e=>{
const b=e.target.closest('button');
if(b)$('cat-'+b.dataset.j).scrollIntoView({behavior:calm()?'auto':'smooth'});
});
}
};

async function meetingArticle(id){
const t=T(),tok=tokn;
const d=await getData();
if(tok!==tokn)return;
const m=(d.meetings||[]).find(x=>String(x.id)===id);
if(!m){app.innerHTML=`<div class="none"><p>${t.none}</p><a class="btn" href="#council">${ic('bank')}${t.council}</a></div>`;return}
const rel=d.links.filter(l=>l.meeting_id===m.id).map(l=>WIKI.find(w=>w.id===l.article_id)).filter(Boolean);
await prep([m.title,m.outcome,...bodyText(m.body),...rel.flatMap(w=>[w.title,w.short])]);
if(tok!==tokn)return;
document.title=TX(m.title)+' · Our Streets Trenton';
const mh=mapHref(PUB.filter(p=>(p.rel||[]).some(id=>rel.some(w=>w.id===id))));
app.innerHTML=`<article class="wiki-article mtg"><p class="kick">${ic('bank')}<span>${fmt(m.meeting_date)}</span></p><h1>${esc(TX(m.title))}</h1>`+(m.outcome?`<p class="pill" data-out="${outK(m.outcome)}">${esc(TX(m.outcome))}</p>`:'')+`<div class="actions">${mh?`<a class="btn" href="${mh}">${ic('map-pin')}${t.onMap}</a>`:''}<button class="btn" id="shr" type="button">${ic('share-network')}${t.share}</button></div>`+renderBody(m.body)+(rel.length?`<h2 class="rel">${t.related}</h2>`+rel.map(w=>card(iconOf(w.cat),TX(w.title),nameOf(w.cat),TX(w.short),'#wiki/'+w.id,w.img?.src,'res h3')).join(''):'')+`</article>`;
bindInl(app.querySelector('article'));
$('shr').addEventListener('click',()=>share(TX(m.title),t));
}

async function wikiArticle(id){
const t=T(),tok=tokn,w=WIKI.find(x=>x.id===id);
if(!w){app.innerHTML=`<div class="none"><p>${t.none}</p><a class="btn" href="#wiki">${ic('book-open')}${t.wiki}</a></div>`;return}
const img=w.img;
const rel=(w.related||[]).map(i=>WIKI.find(x=>x.id===i)).filter(x=>x&&x.id!==w.id);
const own=(w.photos||[]).map(u=>{if(u.startsWith('photo:')){const p=PUB.find(x=>x.path===u.slice(6));return p?mkCom(p):null}const o=WIKI.find(x=>x.img&&x.img.src===u&&x.id!==w.id);return /^https:\/\//.test(u)?{t:o?TX(o.title):TX(w.title),b:o?TX(o.short):'',s:u,tags:[],cat:o?o.cat:w.cat,...(o?{h:'#wiki/'+o.id}:{})}:null}).filter(Boolean);
const ph=[...own,...PUB.filter(p=>(p.rel||[]).includes(w.id)&&!(w.photos||[]).includes('photo:'+p.path)).map(mkCom).sort(byT)];
const dd=await getData();
if(tok!==tokn)return;
const mt=dd.err?[]:dd.meetings.filter(m=>dd.links.some(l=>l.meeting_id===m.id&&l.article_id===w.id));
await prep([w.title,w.short,w.img?.alt,...bodyText(w.body),...rel.flatMap(x=>[x.title,x.short]),...PUB.flatMap(p=>[p.t,p.b,...p.tags]),...mt.map(m=>m.title)]);
if(tok!==tokn)return;
document.title=TX(w.title)+' · Our Streets Trenton';
app.innerHTML=`<article class="wiki-article">`+(img?`<figure class="hero">${pic(img.src,960,TX(img.alt||w.title))}<figcaption>${esc(img.credit)}</figcaption></figure>`:'')+`<a class="cat" data-c="${w.cat}" href="#search-${w.cat}">${ic(iconOf(w.cat))}<span>${nameOf(w.cat)}</span>${ic('caret-right')}</a><h1>${esc(TX(w.title))}</h1><p class="lede">${esc(TX(w.short))}</p>${(w.tags||[]).length?`<div class="tags">${w.tags.map(x=>`<a class="tag" href="#tag/${encodeURIComponent(x)}">${ic('tag')}${esc(tagL(x))}</a>`).join('')}</div>`:''}<div class="actions"><a class="btn" href="#photos/${w.cat}/${encodeURIComponent(w.id)}">${ic('images')}${t.seeImg}</a>${mapHref(ph)?`<a class="btn" href="${mapHref(ph)}">${ic('map-pin')}${t.onMap}</a>`:''}<button class="btn" id="shr" type="button">${ic('share-network')}${t.share}</button></div>`+renderBody(w.body)+(ph.length?`<h2 class="rel">${t.photosOf}</h2><div class="gal" id="ag">${ph.map(tile).join('')}</div>`:'')+(rel.length?`<h2 class="rel">${t.related}</h2>`+rel.map(x=>card(iconOf(x.cat),TX(x.title),nameOf(x.cat),TX(x.short),'#wiki/'+x.id,x.img?.src,'res h3')).join(''):'')+`</article>`;
if(mt.length)app.querySelector('article').insertAdjacentHTML('beforeend',`<h2 class="rel">${t.discussed}</h2>`+mt.map(m=>card('bank',TX(m.title),fmt(m.meeting_date),'','#council/'+m.id,null,'sm')).join(''));
if(ph.length)bindGal($('ag'),ph);
bindInl(app.querySelector('article'));
$('shr').addEventListener('click',()=>share(TX(w.title),t));
}

const pages={
access(){
const t=T();
app.innerHTML=`<div class="page" id="ax"><h1>${t.access}</h1>`+axHtml(['theme','size','contrast','cvd','motion','marks'])+`<button id="axr" type="button" class="btn ghost">${t.aReset}</button></div>`;
axBind($('ax'));
$('axr').addEventListener('click',()=>{const prev=A11Y.stored();A11Y.reset();pages.access();if(A11Y.sync)A11Y.sync(A11Y.get());if(prev)toast(T().axDone,()=>{try{A11Y.load(JSON.parse(prev))}catch{}if(location.hash==='#access')pages.access();if(A11Y.sync)A11Y.sync(A11Y.get())})});
},
about(){
const t=T();
app.innerHTML=`<div class="page"><h1>${t.about}</h1><p>${t.aboutBody}</p></div>`;
},
faq(){
const t=T();
app.innerHTML=`<div class="page"><h1>${t.faq}</h1>`+[1,2,3,4].map(n=>`<details><summary>${t['q'+n]}</summary><p>${t['a'+n]}</p></details>`).join('')+`</div>`;
},
async contribute(){
const t=T(),tok=tokn;
if(gate(t))return;
await prep([...WIKI.map(w=>w.short),...PUB.flatMap(p=>p.tags),...STARTER_TAGS]);
if(tok!==tokn)return;
app.innerHTML=`<div class="page"><h1>${t.contribute}</h1><p>${t.contribBody}</p><form id="f"><label class="field">${t.photoF}<span class="drop"><img id="pprev" alt="" hidden>${ic('camera-plus')}<input type="file" accept="image/*" required></span><small class="hint">${t.photoHint}</small></label><label class="field">${t.topicF}<select id="pc">${CATS.map(c=>`<option value="${c.id}">${nameOf(c.id)}</option>`).join('')}</select></label><input type="text" id="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px"><label class="field">${t.titleF}<input type="text" id="ptitle" required maxlength="120" aria-describedby="ptc" placeholder="${esc(t.titleEx)}"><small class="hint" id="ptc"></small></label><label class="field">${t.capF}<input type="text" id="pcap" maxlength="300" aria-describedby="pcc" placeholder="${esc(t.capEx)}"><small class="hint" id="pcc"></small></label>${tagField(t)}<fieldset class="field rels"><legend>${t.relF}</legend><input type="text" id="prs" role="combobox" aria-expanded="false" aria-controls="prr" aria-autocomplete="list" autocomplete="off" placeholder="${esc(t.relPh)}"><div id="prc" class="tags"></div><div id="prr" class="sug" role="listbox"></div><small class="hint" id="prh">${t.relHint}</small></fieldset><div class="field"><span id="plocL">${t.locF}</span><small class="hint" id="ploc" role="status">${t.locNone}</small><div class="locb" role="group" aria-labelledby="plocL"><button class="btn" type="button" id="plme">${ic('crosshair')}${t.locMe}</button><button class="btn" type="button" id="plpick">${ic('map-pin')}${t.locPick}</button><button class="btn icon" type="button" id="plx" hidden aria-label="${esc(t.locRm)}">${ic('x')}</button></div></div><button class="btn solid" type="submit">${t.submit}</button><div class="ok" id="ok" role="status"></div></form></div>`;
const counter=(i,o,n)=>{const u=()=>{const l=i.value.length;o.textContent=t.maxC.replace('{n}',n)+' · '+l+'/'+n;o.classList.toggle('warn',l>=n)};i.addEventListener('input',u);u()};
counter($('ptitle'),$('ptc'),120);
counter($('pcap'),$('pcc'),300);
let rel=new Set();
const tg=tagInput(t);
const rl=()=>{
const q=$('prs').value.trim().toLowerCase();
$('prc').innerHTML=[...rel].map(id=>{const w=WIKI.find(x=>x.id===id);return w?`<button type="button" class="tag rm" data-id="${esc(id)}" aria-label="${esc(t.rmTag.replace('{x}',TX(w.title)))}">${esc(TX(w.title))}${ic('x')}</button>`:''}).join('');
const full=rel.size>=3;
let l=full||document.activeElement!==$('prs')?[]:WIKI.filter(w=>!rel.has(w.id)&&(!q||(TX(w.title)+' '+TX(w.short)).toLowerCase().includes(q))).sort((a,b)=>TX(a.title).localeCompare(TX(b.title)));
$('prr').innerHTML=l.map(w=>`<button type="button" role="option" class="opt" data-id="${esc(w.id)}"><b>${esc(TX(w.title))}</b><small>${esc(nameOf(w.cat))}</small></button>`).join('')+(!full&&q&&!l.length?`<p class="hint">${t.relNone}</p>`:'');
$('prs').setAttribute('aria-expanded',l.length?'true':'false');
$('prs').disabled=full;
$('prh').textContent=full?t.relMax:t.relHint;
};
$('prs').addEventListener('input',rl);
$('prs').addEventListener('focus',rl);$('prr').addEventListener('pointerdown',e=>e.preventDefault());$('prs').addEventListener('blur',()=>setTimeout(rl,150));
$('prr').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b&&rel.size<3){rel.add(b.dataset.id);$('prs').value='';rl();$('prs').focus()}});
$('prc').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b){rel.delete(b.dataset.id);rl()}});
$('pc').addEventListener('change',rl);
rl();refill();
const bad=file=>!file||!['image/jpeg','image/png','image/webp','image/gif'].includes(file.type)||file.size>5242880;
const why=file=>file&&file.size>5242880?t.big:t.fmt;
const sub=$('f').querySelector('button[type=submit]');
let busy=false;
let loc=null,lver=0,pend=null;
const st=$('ploc');
const locTxt=()=>loc?(loc.src==='photo'?t.locPhoto:t.locSet)+' '+loc.lat.toFixed(4)+', '+loc.lng.toFixed(4):t.locNone;
const setLoc=(lat,lng,src)=>{lver++;loc=lat==null?null:{lat:+lat,lng:+lng,src};st.textContent=locTxt();$('plx').hidden=!loc;$('plpick').lastChild.textContent=loc?t.locAdj:t.locPick};
const live=v=>v===lver&&st.isConnected;
$('plx').addEventListener('click',()=>setLoc(null));
$('plpick').addEventListener('click',()=>pickLoc(loc,(a,b)=>setLoc(a,b,'map')));
const exifLoc=fl=>fl&&fl.type.startsWith('image/')?load('lib/exifr.js?v=1').then(()=>exifr.gps(fl)).then(g=>g&&validLL(g.latitude,g.longitude)&&(g.latitude||g.longitude)?g:null).catch(()=>null):Promise.resolve(null);
$('plme').addEventListener('click',()=>{
const v=++lver,fail=()=>{if(live(v))st.textContent=t.locFail+(loc?' '+locTxt():'')};
if(!navigator.geolocation)return fail();
st.textContent=t.loading;
navigator.geolocation.getCurrentPosition(p=>{if(live(v))setLoc(p.coords.latitude,p.coords.longitude,'me')},fail,{enableHighAccuracy:true,timeout:15000,maximumAge:60000});
});
$('f').querySelector('input[type=file]').addEventListener('change',e=>{
const fl=e.target.files[0];
if(loc&&loc.src==='photo')setLoc(null);
const v=lver;
pend=loc?null:exifLoc(fl).then(g=>{if(g&&!loc&&live(v)&&e.target.files[0]===fl)setLoc(g.latitude,g.longitude,'photo')});
const file=e.target.files[0];
if(file&&!file.type.startsWith('image/')){e.target.value='';$('ok').textContent=t.fmt}else $('ok').textContent='';
const pv=$('pprev');URL.revokeObjectURL(pv.src);const okImg=file&&file.type.startsWith('image/');pv.hidden=!okImg;pv.src=okImg?URL.createObjectURL(file):'';
});
$('f').addEventListener('submit',async e=>{
e.preventDefault();
const f=e.target,ok=$('ok');
if(busy)return;
if(!blankOk(f))return;
if(!sb){ok.textContent=t.notReady;return}
if(!navigator.onLine){ok.textContent=t.offline;return}
const raw=f.querySelector('input[type=file]').files[0];
if($('hp').value){f.reset();ok.textContent=t.thanks;return}
if(!raw||!raw.type.startsWith('image/')){ok.textContent=t.fmt;return}
busy=true;sub.disabled=true;ok.textContent=t.loading;
try{
if(pend)await pend;
const file=await shrink(raw);
if(bad(file)){ok.textContent=why(file);return}
const tags=tg.get();
const title=$('ptitle').value.trim(),caption=$('pcap').value.trim();
const path=crypto.randomUUID()+'-'+file.name.replace(/[^\w.-]/g,'_');
const up=await sb.storage.from('submissions').upload(path,file);
if(up.error){const m=up.error.message||'';ok.textContent=upErr(m,t);console.warn(m);return}
const r=await sb.from('submissions').insert({title,caption:caption||null,cat:$('pc').value,photo_path:path,...(loc?{lat:+loc.lat.toFixed(4),lng:+loc.lng.toFixed(4)}:{}),...(tags.length?{tags}:{}),...(rel.size?{related:[...rel]}:{})});
if(r.error){await sb.storage.from('submissions').remove([path]);ok.textContent=/rate_limited/.test(r.error.message||'')?t.slow:r.error.code==='42501'?t.limit:t.err;return}
ok.textContent=t.thanks;
f.reset();tg.reset();rel=new Set();rl();setLoc(null);$('pprev').hidden=true;
['ptitle','pcap'].forEach(i=>$(i).dispatchEvent(new Event('input')));
}catch{ok.textContent=t.err}
finally{busy=false;sub.disabled=false}
});
},
async 'contribute-articles'(){
const t=T(),tok=tokn;
if(gate(t))return;
await prep([...WIKI.map(w=>w.short),...STARTER_TAGS,...PUB.flatMap(p=>p.tags)]);
if(tok!==tokn)return;
const seen=new Set(),bank=[...PUB.map(p=>({t:TX(p.t),s:p.s,ref:'photo:'+p.path,kind:'bank',path:p.path})),...WIKI.filter(w=>w.img&&/^https:\/\//.test(w.img.src)).map(w=>({t:TX(w.title),s:w.img.src,ref:w.img.src,kind:'url',path:w.img.src}))].filter(p=>p.s&&!seen.has(p.ref)&&seen.add(p.ref)).sort(byT);
app.innerHTML=`<div class="page"><h1>${t['contribute-articles']}</h1><p>${t.artBody}</p><form id="f"><label class="field">${t.topicF}<select id="ac">${CATS.map(c=>`<option value="${c.id}">${nameOf(c.id)}</option>`).join('')}</select></label><input type="text" id="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px"><label class="field">${t.titleF}<input type="text" id="atitle" required maxlength="80" aria-describedby="atc"><small class="hint" id="atc"></small></label><label class="field">${t.shortF}<input type="text" id="ashort" required maxlength="200" aria-describedby="asc" placeholder="${esc(t.shortEx)}"><small class="hint" id="asc"></small></label><div class="field"><span id="heroL">${t.heroF}</span><span class="drop" id="hdrop"><img id="pprev" alt="" hidden>${ic('camera-plus')}<input type="file" id="hfile" accept="image/*" aria-labelledby="heroL"></span><div class="hsel" id="hsel" aria-live="polite"></div>${bank.length?`<button class="btn ghost" type="button" id="hbrowse" aria-haspopup="dialog">${ic('images')}${t.heroBrowse}</button>`:''}<small class="hint" id="hhint">${t.heroHint}</small></div><label class="field">${t.artBodyF}<textarea id="abody" rows="10" required maxlength="3000" aria-describedby="abc"></textarea><small class="hint" id="abc"></small></label>${tagField(t)}<fieldset class="field rels"><legend>${t.relF}</legend><input type="text" id="prs" role="combobox" aria-expanded="false" aria-controls="prr" aria-autocomplete="list" autocomplete="off" placeholder="${esc(t.relPh)}"><div id="prc" class="tags"></div><div id="prr" class="sug" role="listbox"></div><small class="hint" id="prh"></small></fieldset><button class="btn solid" type="submit">${t.submit}</button><div class="ok" id="ok" role="status"></div></form></div>`;
const counter=(i,o,n)=>{const u=()=>{const l=i.value.length;o.textContent=t.maxC.replace('{n}',n)+' · '+l+'/'+n;o.classList.toggle('warn',l>=n)};i.addEventListener('input',u);u()};
counter($('atitle'),$('atc'),80);counter($('ashort'),$('asc'),200);counter($('abody'),$('abc'),3000);
let rel=new Set(),picks=[];
const tg=tagInput(t);
const rl=()=>{
const q=$('prs').value.trim().toLowerCase();
$('prc').innerHTML=[...rel].map(id=>{const w=WIKI.find(x=>x.id===id);return w?`<button type="button" class="tag rm" data-id="${esc(id)}" aria-label="${esc(t.rmTag.replace('{x}',TX(w.title)))}">${esc(TX(w.title))}${ic('x')}</button>`:''}).join('');
const full=rel.size>=3;
const l=full||document.activeElement!==$('prs')?[]:WIKI.filter(w=>!rel.has(w.id)&&(!q||(TX(w.title)+' '+TX(w.short)).toLowerCase().includes(q))).sort((a,b)=>TX(a.title).localeCompare(TX(b.title)));
$('prr').innerHTML=l.map(w=>`<button type="button" role="option" class="opt" data-id="${esc(w.id)}"><b>${esc(TX(w.title))}</b><small>${esc(nameOf(w.cat))}</small></button>`).join('')+(!full&&q&&!l.length?`<p class="hint">${t.none}</p>`:'');
$('prs').setAttribute('aria-expanded',l.length?'true':'false');
$('prs').disabled=full;
$('prh').textContent=full?t.relMax:t.artRelHint;
};
$('prs').addEventListener('input',rl);$('prs').addEventListener('focus',rl);$('prr').addEventListener('pointerdown',e=>e.preventDefault());$('prs').addEventListener('blur',()=>setTimeout(rl,150));
$('prr').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b&&rel.size<3){rel.add(b.dataset.id);$('prs').value='';rl();$('prs').focus()}});
$('prc').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b){rel.delete(b.dataset.id);rl()}});
rl();refill();
const pv=$('pprev');
const showPv=src=>{if(pv.src.startsWith('blob:'))URL.revokeObjectURL(pv.src);pv.hidden=!src;pv.src=src||''};
const drawPicks=()=>{
$('hdrop').hidden=picks.length>0;
$('hhint').textContent=picks.length>1?t.heroMulti:t.heroHint;
$('hsel').innerHTML=picks.map((p,i)=>`<div class="hs">${pic(p.s,300,'')}${i?`<button type="button" class="hsm" data-k="${i}">${ic('star')}${t.heroMake}</button>`:`<span class="hsb">${ic('star')}${t.heroBadge}</span>`}<button type="button" class="hsx" data-x="${i}" aria-label="${esc(t.heroRm.replace('{x}',p.t))}">${ic('x')}</button></div>`).join('');
};
$('hsel').addEventListener('click',e=>{
const x=e.target.closest('[data-x]'),k=e.target.closest('[data-k]');
if(x){picks.splice(+x.dataset.x,1);drawPicks();if(!picks.length)$('hfile').focus()}
else if(k){const[p]=picks.splice(+k.dataset.k,1);picks.unshift(p);drawPicks()}
});
$('hfile').addEventListener('change',e=>{
const fl=e.target.files[0];$('ok').textContent='';
if(fl&&!fl.type.startsWith('image/')){e.target.value='';$('ok').textContent=t.fmt;showPv('');return}
showPv(fl?URL.createObjectURL(fl):'');
});
const openBank=()=>{
const d=document.createElement('dialog');d.id='pbd';d.setAttribute('aria-labelledby','pbh');
d.innerHTML=`<div class="tgh"><h2 id="pbh">${t.bankT}</h2><button class="btn icon" type="button" data-x aria-label="${esc(t.close)}">${ic('x')}</button></div><p class="hint">${t.bankHint}</p><div class="pbg">${bank.map((p,i)=>`<button type="button" class="pbt" data-i="${i}" aria-pressed="false" aria-label="${esc(p.t)}"><span class="pbi">${pic(p.s,300,'',' loading="lazy"')}<span class="ck">${ic('check')}</span></span><span class="pbn" aria-hidden="true">${esc(p.t)}</span></button>`).join('')}</div><div class="pbbar"><button class="btn solid" type="button" id="pbok" disabled>${t.bankUse}</button></div>`;
document.body.appendChild(d);
let sel=picks.map(p=>bank.indexOf(p)).filter(i=>i>=0);
const go=d.querySelector('#pbok');
const mark=()=>{d.querySelectorAll('.pbt').forEach(x=>x.setAttribute('aria-pressed',sel.includes(+x.dataset.i)));go.disabled=!sel.length;go.lastChild.textContent=sel.length?t.bankUseN.replace('{n}',sel.length):t.bankUse};
mark();
d.addEventListener('close',()=>d.remove());
d.addEventListener('click',e=>{
if(e.target.closest('[data-x]')){d.close();return}
const b=e.target.closest('.pbt');
if(b){const i=+b.dataset.i;sel=sel.includes(i)?sel.filter(x=>x!==i):[...sel,i];mark()}
});
go.addEventListener('click',()=>{picks=sel.map(i=>bank[i]);d.close();$('hfile').value='';showPv('');$('ok').textContent='';drawPicks();$('hbrowse').focus()});
d.showModal();
const on=d.querySelector('.pbt[aria-pressed="true"]');if(on)on.scrollIntoView({block:'center'});
};
if($('hbrowse'))$('hbrowse').addEventListener('click',openBank);
const bad=file=>!file||!['image/jpeg','image/png','image/webp','image/gif'].includes(file.type)||file.size>5242880;
const sub=$('f').querySelector('button[type=submit]');
let busy=false;
$('f').addEventListener('submit',async e=>{
e.preventDefault();
const f=e.target,ok=$('ok');
if(busy)return;
if(!blankOk(f))return;
if(!sb){ok.textContent=t.notReady;return}
if(!navigator.onLine){ok.textContent=t.offline;return}
if($('hp').value){f.reset();ok.textContent=t.artThanks;return}
const raw=$('hfile').files[0];
if(!raw&&!picks.length){ok.textContent=t.heroNeed;return}
busy=true;sub.disabled=true;ok.textContent=t.loading;
let path='',kind='',extra=[];
try{
if(picks.length){path=picks[0].path;kind=picks[0].kind;extra=picks.slice(1).map(p=>p.ref)}
else{
if(!raw.type.startsWith('image/')){ok.textContent=t.fmt;return}
const file=await shrink(raw);
if(bad(file)){ok.textContent=file.size>5242880?t.big:t.fmt;return}
path=crypto.randomUUID()+'-'+file.name.replace(/[^\w.-]/g,'_');
const up=await sb.storage.from('submissions').upload(path,file);
if(up.error){const m=up.error.message||'';ok.textContent=upErr(m,t);console.warn(m);path='';return}
kind='upload';
}
const tags=tg.get();
const r=await sb.from('article_submissions').insert({...(tags.length?{tags}:{}),cat:$('ac').value,title:$('atitle').value.trim().replace(/\s+/g,' '),short:$('ashort').value.trim(),body:$('abody').value.trim(),img_path:path,img_kind:kind,...(extra.length?{extra}:{}),...(rel.size?{related:[...rel]}:{})});
if(r.error){if(kind==='upload')await sb.storage.from('submissions').remove([path]);ok.textContent=/rate_limited/.test(r.error.message||'')?t.slow:r.error.code==='42501'?t.limit:t.err;console.warn(r.error.message);return}
ok.textContent=t.artThanks;
f.reset();tg.reset();rel=new Set();picks=[];rl();showPv('');drawPicks();
['atitle','ashort','abody'].forEach(i=>$(i).dispatchEvent(new Event('input')));
}catch{ok.textContent=t.err}
finally{busy=false;sub.disabled=false}
});
},
account(){
const t=T();
if(!sb){app.innerHTML=`<div class="page"><h1>${t.account}</h1><div class="none">${t.notReady}</div></div>`;return}
if(!ready){app.innerHTML=`<div class="page"><h1>${t.account}</h1><div class="none">${t.loading}</div></div>`;return}
if(user&&authMode==='newpw'){
app.innerHTML=`<div class="page"><h1>${t.newPwT}</h1><form id="f"><label class="field">${t.pass}<input type="password" id="npw" autocomplete="new-password" minlength="6" required aria-describedby="pwh"><small class="hint" id="pwh">${t.pwHint}</small></label><button class="btn solid" type="submit">${ic('password')}${t.savePw}</button><div class="ok" id="ok" role="status"></div></form></div>`;
$('f').addEventListener('submit',async e=>{
e.preventDefault();
const ok=$('ok'),b=e.target.querySelector('button');
ok.textContent='';b.disabled=true;
const r=await sb.auth.updateUser({password:$('npw').value});
b.disabled=false;
if(r.error){const m=(r.error.message||'').toLowerCase();ok.textContent=r.error.code==='same_password'||r.error.code==='weak_password'||m.includes('password')?t.weakPw:t.err;return}
authMode='in';pages.account();toast(t.pwSaved);
});
return;
}
if(user){
app.innerHTML=`<div class="page"><h1>${t.account}</h1><p>${t.signedAs}<br><b>${esc(user.email)}</b></p><button id="out" class="btn solid">${ic('sign-out')}${t.signout}</button><h2 class="sec">${t.myContrib}</h2><div id="mc" role="status"><p>${t.loading}</p></div></div>`;
$('out').addEventListener('click',()=>sb.auth.signOut());
const tok=tokn,q=tb=>sb.from(tb).select('title,status,created_at').eq('user_id',user.id).order('created_at',{ascending:false});
Promise.all([q('submissions'),q('article_submissions')]).then(([ph,ar])=>{
if(tok!==tokn||!$('mc'))return;
const a=t.ad,rows=[...(ph.data||[]).map(r=>({...r,i:'camera',k:t.photos})),...(ar.data||[]).map(r=>({...r,i:'article',k:t.wiki}))].sort((x,y)=>y.created_at.localeCompare(x.created_at));
$('mc').innerHTML=rows.length?`<ul class="mine">${rows.map(r=>`<li>${ic(r.i)}<span><b>${esc(r.title)}</b><small>${esc(r.k)} · ${fmt(r.created_at.slice(0,10))}</small></span><span class="tag st-${r.status}">${esc(a[r.status]||r.status)}</span></li>`).join('')}</ul>`:`<p>${t.noContrib}</p>`;
});
return;
}
if(authMode==='reset'){
app.innerHTML=`<div class="page"><h1>${t.resetT}</h1><p>${t.resetBody}</p><form id="f"><label class="field">${t.email}<input type="email" autocomplete="email" required></label><button class="btn solid" type="submit">${t.resetBtn}</button><div class="ok" id="ok" role="status"></div></form><button id="sw" class="btn ghost" type="button">${t.backIn}</button></div>`;
$('sw').addEventListener('click',()=>{authMode='in';pages.account()});
$('f').addEventListener('submit',async e=>{
e.preventDefault();
const ok=$('ok'),b=e.target.querySelector('button');
ok.textContent='';b.disabled=true;
const r=await sb.auth.resetPasswordForEmail(e.target.querySelector('input').value.trim(),{redirectTo:location.origin+location.pathname});
b.disabled=false;
ok.textContent=!r.error?t.resetSent:r.error.status===429?t.rate:t.err;
});
return;
}
if(authMode==='newpw')authMode='in';
const up=authMode==='up';
app.innerHTML=`<div class="page"><h1>${up?t.signup:t.signin}</h1><form id="f"><label class="field">${t.email}<input type="email" autocomplete="email" required></label><label class="field">${t.pass}<input type="password" autocomplete="${up?'new-password':'current-password'}" minlength="6" required${up?' aria-describedby="pwh"':''}>${up?`<small class="hint" id="pwh">${t.pwHint}</small>`:''}</label><label class="check"><input type="checkbox" id="rm" checked>${t.remember}</label><button class="btn solid" type="submit">${up?t.signup:t.signin}</button><div class="ok" id="ok" role="status"></div></form>${up?'':`<button id="fg" class="btn ghost" type="button">${t.forgot}</button>`}<button id="sw" class="btn ghost" type="button">${up?t.haveAcct:t.noAcct}</button></div>`;
$('sw').addEventListener('click',()=>{authMode=up?'in':'up';pages.account()});
if(!up)$('fg').addEventListener('click',()=>{authMode='reset';pages.account()});
$('f').addEventListener('submit',async e=>{
e.preventDefault();
const[em,pw]=[...e.target.querySelectorAll('input')].map(i=>i.value);
const ok=$('ok');
ok.textContent='';
const rm=$('rm').checked;
try{
const other=rm?sessionStorage:localStorage;
Object.keys(other).filter(k=>k.startsWith('sb-')&&k.endsWith('-auth-token')).forEach(k=>other.removeItem(k));
localStorage.setItem('remember',rm?'1':'0');
}catch{}
const r=up?await sb.auth.signUp({email:em,password:pw}):await sb.auth.signInWithPassword({email:em,password:pw});
if(r.error){
const c=r.error.code||'',m=(r.error.message||'').toLowerCase();
ok.textContent=c==='invalid_credentials'||m.includes('invalid login')?t.badLogin:c==='email_not_confirmed'||m.includes('not confirmed')?t.needConfirm:c==='user_already_exists'||m.includes('already registered')?t.exists:c==='weak_password'||m.includes('password')?t.weakPw:c==='over_request_rate_limit'||c==='over_email_send_rate_limit'||r.error.status===429?t.rate:c==='validation_failed'||m.includes('email')?t.badEmail:t.err;
return;
}
if(up&&!r.data.session){ok.textContent=t.confirm;authMode='in'}
});
},
async admin(){
const t=T(),a=t.ad;
if(!sb||!ready){app.innerHTML=`<div class="page"><h1>${a.admin}</h1><div class="none">${!sb?t.notReady:t.loading}</div></div>`;return}
if(!isAdmin){app.innerHTML=`<div class="page"><h1>${a.admin}</h1><div class="none">${a.adminOnly}</div></div>`;return}
const tok=tokn;
const topics=CATS.map(c=>`<option value="${c.id}">${nameOf(c.id)}</option>`).join('');
app.innerHTML=`<div class="page"><h1>${a.admin}</h1>
<div class="ok" id="aerr" role="alert"></div>
<nav class="chips" id="atabs" role="tablist"><button class="chip on" data-p="m" id="tab-m" aria-controls="pane-m" type="button" role="tab" aria-selected="true">${ic('bank')}${a.mtgs}<span class="cnt" id="cm"></span></button><button class="chip" data-p="w" id="tab-w" aria-controls="pane-w" type="button" role="tab" aria-selected="false">${ic('book-open')}${a.wikiT}<span class="cnt" id="cw"></span></button><button class="chip" data-p="s" id="tab-s" aria-controls="pane-s" type="button" role="tab" aria-selected="false">${ic('camera')}${a.subs}<span class="cnt" id="cs"></span></button><button class="chip" data-p="a" id="tab-a" aria-controls="pane-a" type="button" role="tab" aria-selected="false">${ic('article')}${a.artsT}<span class="cnt" id="ca"></span></button></nav>
<section data-pane="m" id="pane-m" role="tabpanel" aria-labelledby="tab-m">
<p class="pdesc">${a.descM}</p>
<div class="apanel"><h2 class="sec" id="mfh">${a.addM}</h2>
<form id="mf"><input type="hidden" id="mid">
<label class="field">${a.mDate}<input type="date" id="md" required></label>
<label class="field">${a.title}<input type="text" id="mt" required></label>
<label class="field">${a.outcomeF}<input type="text" id="mo" maxlength="40"></label>
<label class="field">${a.summary}<textarea id="mb" rows="5" required aria-describedby="mbh"></textarea></label><div class="imgrow"><button class="btn" type="button" data-img="mb">${ic('image')}${a.insImg}</button><small class="hint" id="mbh">${a.imgHelp}</small></div>
<div class="field rels"><label for="mrs">${a.relA}</label><input type="text" id="mrs" role="combobox" aria-expanded="false" aria-controls="mrr" aria-autocomplete="list" autocomplete="off" placeholder="${esc(t.relPh)}"><div id="mrc" class="tags"></div><div id="mrr" class="sug" role="listbox"></div></div>
<button class="btn solid" type="submit">${a.saveM}</button>
<button id="mx" class="btn ghost" type="button" hidden>${a.cancelEd}</button>
<div class="ok" id="mok" role="status"></div></form></div>
<h2 class="sec lh">${a.allM}</h2>
<input type="search" class="flt" data-for="ml" placeholder="${a.filter}" aria-label="${a.filter}"><div id="ml"></div></section>
<section data-pane="w" id="pane-w" role="tabpanel" aria-labelledby="tab-w" hidden>
<p class="pdesc">${a.descW}</p>
<div class="apanel"><h2 class="sec" id="wfh">${a.addW}</h2>
<form id="wf"><input type="hidden" id="wkey">
<label class="field">${a.topic}<select id="wc">${topics}</select></label>
<label class="field">${a.title}<input type="text" id="wt" required maxlength="80" aria-describedby="wurl"><small class="hint" id="wurl"></small></label>
<label class="field">${a.shortS}<input type="text" id="ws" required></label>
<label class="field">${a.bodyF}<textarea id="wbd" rows="8" required aria-describedby="wbh"></textarea></label><div class="imgrow"><button class="btn" type="button" data-img="wbd">${ic('image')}${a.insImg}</button><small class="hint" id="wbh">${a.imgHelp}</small></div>
<label class="field">${a.tagsCsv}<input type="text" id="wtg"></label>
<label class="field">${a.imgUrl}<input type="url" id="wimg"></label>
<label class="field">${a.imgCr}<input type="text" id="wcr"></label>
<label class="field">${a.imgAlt}<input type="text" id="wal"></label>
<button class="btn solid" type="submit">${a.saveW}</button>
<button id="wx" class="btn ghost" type="button" hidden>${a.cancelEd}</button>
<div class="ok" id="wok" role="status"></div></form></div>
<h2 class="sec lh">${a.allW}</h2>
<input type="search" class="flt" data-for="wl" placeholder="${a.filter}" aria-label="${a.filter}"><div id="wl"></div></section>
<section data-pane="s" id="pane-s" role="tabpanel" aria-labelledby="tab-s" hidden>
<p class="pdesc">${a.descS}</p>
<div class="apanel" id="sfp" hidden><h2 class="sec">${a.editS}</h2>
<form id="sf"><input type="hidden" id="sid">
<label class="field">${a.topic}<select id="sc">${topics}</select></label>
<label class="field">${a.title}<input type="text" id="st" required></label>
<label class="field">${a.caption}<input type="text" id="sp"></label>
<label class="field">${a.tagsCsv}<input type="text" id="stg"></label>
<button class="btn solid" type="submit">${a.saveS}</button>
<button id="sx" class="btn ghost" type="button">${a.cancelEd}</button></form></div>
<h2 class="sec lh" id="slh">${a.review}</h2>
<label class="check"><input type="checkbox" id="srev">${a.showRev}</label><input type="search" class="flt" data-for="sl" placeholder="${a.filter}" aria-label="${a.filter}"><div id="sl"></div></section>
<section data-pane="a" id="pane-a" role="tabpanel" aria-labelledby="tab-a" hidden>
<p class="pdesc">${a.descA}</p>
<h2 class="sec lh" id="alh">${a.review}</h2>
<label class="check"><input type="checkbox" id="arev">${a.showRev}</label><input type="search" class="flt" data-for="al" placeholder="${a.filter}" aria-label="${a.filter}"><div id="al"></div></section></div>`;
let D={meetings:[],links:[]};
let S=[];
let AS=[];
let mSel=new Set();
const mrl=()=>{
const q=$('mrs').value.trim().toLowerCase();
$('mrc').innerHTML=[...mSel].map(id=>{const w=WIKI.find(x=>x.id===id);return w?`<button type="button" class="tag rm" data-id="${esc(id)}" aria-label="${esc(t.rmTag.replace('{x}',w.title))}">${esc(w.title)}${ic('x')}</button>`:''}).join('');
const l=document.activeElement===$('mrs')?WIKI.filter(w=>!mSel.has(w.id)&&(!q||(w.title+' '+w.short+' '+w.id).toLowerCase().includes(q))).sort((a,b)=>a.title.localeCompare(b.title)):[];
$('mrr').innerHTML=l.map(w=>`<button type="button" role="option" class="opt" data-id="${esc(w.id)}"><b>${esc(w.title)}</b><small>${nameOf(w.cat)}</small></button>`).join('')+(q&&!l.length?`<p class="hint">${t.none}</p>`:'');
$('mrs').setAttribute('aria-expanded',l.length?'true':'false');
};
const resetM=()=>{$('mf').reset();$('mid').value='';$('mx').hidden=true;$('mfh').textContent=a.addM;mSel=new Set();mrl()};
const resetW=()=>{$('wf').reset();$('wkey').value='';$('wx').hidden=true;$('wfh').textContent=a.addW;wu()};
const wu=()=>{const v=slug($('wt').value);$('wurl').textContent=v?a.urlL+' #wiki/'+v:''};
$('mrs').addEventListener('input',mrl);$('mrs').addEventListener('focus',mrl);$('mrs').addEventListener('blur',()=>setTimeout(mrl,150));
$('mrs').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const b=$('mrr').querySelector('[data-id]');if(b)b.click()}else if(e.key==='Escape'&&$('mrs').value){e.preventDefault();$('mrs').value='';mrl()}});
$('mrr').addEventListener('pointerdown',e=>e.preventDefault());
$('mrr').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b){mSel.add(b.dataset.id);$('mrs').value='';mrl();$('mrs').focus()}});
$('mrc').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b){mSel.delete(b.dataset.id);mrl();$('mrs').focus()}});
$('wt').addEventListener('input',wu);
app.querySelectorAll('[data-img]').forEach(b=>b.addEventListener('click',()=>imgDialog($(b.dataset.img))));
const imgDialog=ta=>{
const d=document.createElement('dialog');d.id='imd';d.setAttribute('aria-labelledby','imdh');
const bank=PUB.slice().sort(byT);
d.innerHTML=`<div class="tgh"><h2 id="imdh">${a.insImg}</h2><button class="btn icon" type="button" data-x aria-label="${esc(t.close)}">${ic('x')}</button></div>
<label class="field">${a.imgUp}<input type="file" id="imf" accept="image/*"></label>
${bank.length?`<p class="hint">${a.imgBank}</p><div class="imgpick" id="imp">${bank.map((p,i)=>`<button type="button" data-i="${i}" aria-pressed="false" aria-label="${esc(p.t)}"><span class="pbi">${pic(p.s,300,'',' loading="lazy"')}</span><span class="pbn" aria-hidden="true">${esc(p.t)}</span></button>`).join('')}</div>`:''}
<label class="field">${a.imgAltF}<input type="text" id="ima" maxlength="200"></label>
<label class="field">${a.imgCapF}<input type="text" id="imc" maxlength="200"></label>
<div class="ok" id="imo" role="status"></div>
<div class="row2"><button class="btn" type="button" data-x>${t.cancel}</button><button class="btn solid" type="button" id="imgo">${a.insert}</button></div>`;
document.body.appendChild(d);
let pick=null;
d.addEventListener('close',()=>d.remove());
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()});
const imp=d.querySelector('#imp');
if(imp)imp.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;pick=bank[+b.dataset.i];d.querySelector('#imf').value='';imp.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(!$('ima').value)$('ima').value=pick.t});
d.querySelector('#imf').addEventListener('change',()=>{pick=null;if(imp)imp.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed','false'))});
$('imgo').addEventListener('click',async()=>{
const f=d.querySelector('#imf').files[0],alt=$('ima').value.trim().replace(/[[\]]/g,''),cap=$('imc').value.trim().replace(/"/g,'”');
if((!f&&!pick)||!alt){$('imo').textContent=a.imgNeed;return}
let url;
if(pick)url='photo:'+pick.path;
else{
if(!f.type.startsWith('image/')){$('imo').textContent=t.fmt;return}
$('imgo').disabled=true;$('imo').textContent=t.loading;
const img=await shrink(f);
if(!['image/jpeg','image/png','image/webp','image/gif'].includes(img.type)||img.size>5242880){$('imo').textContent=img.size>5242880?t.big:t.fmt;$('imgo').disabled=false;return}
const path=crypto.randomUUID()+'.'+(img.type.split('/')[1]||'jpg');
const up=await sb.storage.from('media').upload(path,img,{contentType:img.type});
if(up.error){$('imo').textContent=a.failed+up.error.message;$('imgo').disabled=false;return}
url=sb.storage.from('media').getPublicUrl(path).data.publicUrl;
}
const mk=`![${alt}](${url}${cap?` "${cap}"`:''})`;
const v=ta.value,at=ta.selectionStart??v.length,pre=v.slice(0,at).replace(/\s*$/,''),post=v.slice(at).replace(/^\s*/,'');
ta.value=(pre?pre+'\n\n':'')+mk+(post?'\n\n'+post:'');
const pos=(pre?pre.length+2:0)+mk.length;
d.close();ta.focus();ta.setSelectionRange(pos,pos);
});
d.showModal();
};
const counts=()=>{$('cm').textContent=D.meetings.filter(m=>!gone.has(m.id)).length;$('cw').textContent=WIKI.filter(w=>!gone.has(w.id)).length;const p=S.filter(s=>!gone.has(s.id)&&s.status==='pending').length;$('cs').textContent=p;$('cs').classList.toggle('hot',p>0);const pa=AS.filter(s=>!gone.has(s.id)&&s.status==='pending').length;$('ca').textContent=pa;$('ca').classList.toggle('hot',pa>0)};
const gone=new Set();
const cut=(b,id,msg,commit)=>{gone.add(id);const row=b.closest('.arow');if(row)row.hidden=true;counts();toast(msg,()=>{gone.delete(id);if(row)row.hidden=false;counts()},async()=>{await commit();gone.delete(id);await draw()})};
const fail=r=>{$('aerr').textContent=r&&r.error?a.failed+r.error.message:'';return !!(r&&r.error)};
const drawS=()=>{
const v=S.filter(s=>!gone.has(s.id)&&($('srev').checked||s.status==='pending'));
$('slh').textContent=($('srev').checked?a.allS:a.review)+' ('+v.length+')';
counts();
$('sl').innerHTML=v.map(s=>`<div class="arow"><div><b>${esc(s.title)}</b><small>${a[s.status]||s.status}${s.caption?' · '+esc(s.caption):''}</small></div><button class="btn icon" data-sv="${s.id}" aria-label="${a.viewPhoto}">${ic('image')}</button><button class="btn icon" data-se="${s.id}" aria-label="${a.edit}">${ic('pencil-simple')}</button><button class="btn icon" data-sa="${s.id}" aria-label="${a.approve}">${ic('check')}</button><button class="btn icon" data-sr="${s.id}" aria-label="${a.reject}">${ic('x')}</button><button class="btn icon" data-sd="${s.id}" aria-label="${a.del}">${ic('trash')}</button></div>`).join('')||`<small>${$('srev').checked?a.noSubs:a.noPend}</small>`;
};
const draw=async()=>{
D=await getData(true);
if(tok!==tokn)return;
const{data:subs}=await sb.from('submissions').select('*').order('created_at',{ascending:false});
if(tok!==tokn)return;
S=subs||[];
const{data:asub}=await sb.from('article_submissions').select('*').order('created_at',{ascending:false});
if(tok!==tokn)return;
AS=asub||[];
$('wl').innerHTML=WIKI.filter(w=>!gone.has(w.id)).map(w=>`<div class="arow"><div><b>${esc(w.title)}</b><small>${esc(w.id)}</small></div><button class="btn icon" data-we="${w.id}" aria-label="${a.edit}">${ic('pencil-simple')}</button><button class="btn icon" data-wd="${w.id}" aria-label="${a.del}">${ic('trash')}</button></div>`).join('');
drawS();
drawA();
mrl();
$('ml').innerHTML=D.meetings.filter(m=>!gone.has(m.id)).map(m=>`<div class="arow"><div><b>${esc(m.title)}</b><small>${m.meeting_date}${m.outcome?' · '+esc(m.outcome):''}</small></div><button class="btn icon" data-me="${m.id}" aria-label="${a.edit}">${ic('pencil-simple')}</button><button class="btn icon" data-md="${m.id}" aria-label="${a.del}">${ic('trash')}</button></div>`).join('');
};
$('mf').addEventListener('submit',async e=>{
e.preventDefault();
const id=$('mid').value;
const p={meeting_date:$('md').value,title:$('mt').value.trim(),body:$('mb').value.trim()};
const o=$('mo').value.trim();
if(o||(id&&(D.meetings.find(x=>x.id===id)||{}).outcome))p.outcome=o||null;
const r=id?await sb.from('meetings').update(p).eq('id',id).select().single():await sb.from('meetings').insert(p).select().single();
if(r.error){$('mok').textContent=a.couldNot+r.error.message;return}
const picked=[...mSel].map(id=>({meeting_id:r.data.id,article_id:id}));
await sb.from('meeting_articles').delete().eq('meeting_id',r.data.id);
if(picked.length)await sb.from('meeting_articles').insert(picked);
resetM();
$('mok').textContent=a.saved;
await draw();
});
$('ml').addEventListener('click',async e=>{
const b=e.target.closest('button');
if(!b)return;
if(b.dataset.me){
const m=D.meetings.find(x=>x.id===b.dataset.me);
const on=new Set(D.links.filter(l=>l.meeting_id===m.id).map(l=>l.article_id));
$('mid').value=m.id;$('md').value=m.meeting_date;$('mt').value=m.title;$('mo').value=m.outcome||'';$('mb').value=m.body;
mSel=new Set(on);$('mrs').value='';mrl();
$('mx').hidden=false;$('mok').textContent='';$('mfh').textContent=a.editM;
window.scrollTo(0,0);
}else if(b.dataset.md){
const id=b.dataset.md;
cut(b,id,a.mDel,async()=>fail(await sb.from('meetings').delete().eq('id',id)));
}
});
$('wf').addEventListener('submit',async e=>{
e.preventDefault();
const key=$('wkey').value;
const title=$('wt').value.trim().replace(/\s+/g,' '),id=slug(title);
if(!id){$('wok').textContent=a.badTitle;return}
if(WIKI.some(w=>w.id!==key&&(w.id===id||w.title.toLowerCase()===title.toLowerCase()))){$('wok').textContent=a.dupTitle;$('wt').focus();return}
const p={id,cat:$('wc').value,title,short:$('ws').value.trim(),body:$('wbd').value.split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean),img_src:$('wimg').value.trim()||null,img_credit:$('wcr').value.trim()||null,img_alt:$('wal').value.trim()||null,tags:[...new Set($('wtg').value.split(',').map(x=>x.trim().toLowerCase().slice(0,24)).filter(x=>x&&!isTopic(x)))].slice(0,5)};
const r=key?await sb.from('wiki_articles').update(p).eq('id',key):await sb.from('wiki_articles').insert(p);
if(r.error){$('wok').textContent=r.error.code==='23505'?a.dupTitle:a.couldNot+r.error.message;return}
if(key&&key!==id){const{data:rs}=await sb.from('submissions').select('id,related').contains('related',[key]);for(const x of rs||[])await sb.from('submissions').update({related:x.related.map(v=>v===key?id:v)}).eq('id',x.id)}
resetW();
$('wok').textContent=a.saved;
wikiReady=loadWiki();
await wikiReady;
await draw();
});
$('wl').addEventListener('click',async e=>{
const b=e.target.closest('button');
if(!b)return;
if(b.dataset.we){
const w=WIKI.find(x=>x.id===b.dataset.we);
$('wkey').value=w.id;$('wc').value=w.cat;$('wt').value=w.title;$('ws').value=w.short;$('wbd').value=paras(w.body).join('\n\n');$('wimg').value=w.img?.src||'';$('wcr').value=w.img?.credit||'';$('wal').value=w.img?.alt||'';$('wtg').value=(w.tags||[]).join(', ');wu();
$('wx').hidden=false;$('wok').textContent='';$('wfh').textContent=a.editW;
window.scrollTo(0,0);
}else if(b.dataset.wd){
const id=b.dataset.wd;
cut(b,id,a.wDel,async()=>{if(fail(await sb.from('wiki_articles').delete().eq('id',id)))return;wikiReady=loadWiki();await wikiReady});
}
});
$('wx').addEventListener('click',()=>{resetW();$('wok').textContent=''});
$('atabs').addEventListener('click',e=>{
const b=e.target.closest('button');
if(!b)return;
document.querySelectorAll('#atabs button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});
document.querySelectorAll('[data-pane]').forEach(x=>x.hidden=x.dataset.pane!==b.dataset.p);
});
$('atabs').addEventListener('keydown',e=>{
const l=[...document.querySelectorAll('#atabs button')],i=l.indexOf(document.activeElement);
const j={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:l.length-1}[e.key];
if(i<0||j===undefined)return;
e.preventDefault();const n=l[(j+l.length)%l.length];n.focus();n.click();
});
$('sf').addEventListener('submit',async e=>{
e.preventDefault();
if(fail(await sb.from('submissions').update({cat:$('sc').value,title:$('st').value.trim(),caption:$('sp').value.trim()||null,tags:[...new Set($('stg').value.split(',').map(x=>x.trim().toLowerCase().slice(0,24)).filter(x=>x&&!isTopic(x)))].slice(0,5)}).eq('id',$('sid').value)))return;
$('sfp').hidden=true;
await draw();
});
$('sx').addEventListener('click',()=>{$('sfp').hidden=true});
$('srev').addEventListener('change',drawS);
$('sl').addEventListener('click',async e=>{
let b=e.target.closest('button');
if(!b){const r=e.target.closest('.arow');b=r&&r.querySelector('[data-sv]');if(!b)return}
const id=b.dataset.sv||b.dataset.se||b.dataset.sa||b.dataset.sr||b.dataset.sd;
const s=S.find(x=>x.id===id);
if(!s)return;
if(b.dataset.sv){
const{data}=/^https?:\/\//.test(s.photo_path||'')?{data:{signedUrl:s.photo_path}}:await sb.storage.from('submissions').createSignedUrl(s.photo_path,300);
showPhoto({t:s.title,b:s.caption||'',s:data?data.signedUrl:'',cat:s.cat,plain:true,lat:s.lat,lng:s.lng,tags:s.tags||[],rel:relOf(s.related),meta:[a.status+(a[s.status]||s.status),a.topicL+nameOf(s.cat&&CATS.some(c=>c.id===s.cat)?s.cat:'all'),a.submitted+new Date(s.created_at).toLocaleString(lang)]});
}else if(b.dataset.se){
$('sid').value=s.id;$('sc').value=s.cat||CATS[0].id;$('st').value=s.title;$('sp').value=s.caption||'';$('stg').value=(s.tags||[]).join(', ');
$('sfp').hidden=false;$('sfp').scrollIntoView({block:'start'});$('st').focus({preventScroll:true});
}else if(b.dataset.sa||b.dataset.sr){
const prev=s.status,to=b.dataset.sa?'approved':'rejected';
const set=async st=>{if(fail(await sb.from('submissions').update({status:st}).eq('id',s.id)))return;if(st==='approved'||prev==='approved'){wikiReady=loadWiki();await wikiReady}await draw()};
flushUndo();
await set(to);
toast(to==='approved'?a.sApp:a.sRej,()=>set(prev));
}else if(b.dataset.sd){
cut(b,s.id,a.sDel,async()=>{if(fail(await sb.from('submissions').delete().eq('id',s.id)))return;await sb.storage.from('submissions').remove([s.photo_path])});
}
});
document.querySelectorAll('.flt').forEach(i=>i.addEventListener('input',()=>{
const q=i.value.toLowerCase();
$(i.dataset.for).querySelectorAll('.arow').forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(q));
}));
const drawA=()=>{
const v=AS.filter(s=>!gone.has(s.id)&&($('arev').checked||s.status==='pending'));
$('alh').textContent=($('arev').checked?a.allS:a.review)+' ('+v.length+')';
counts();
$('al').innerHTML=v.map(s=>`<div class="arow"><div><b>${esc(s.title)}</b><small>${a[s.status]||s.status} · ${esc(nameOf(s.cat))}</small></div><button class="btn icon" data-av="${s.id}" aria-label="${a.viewArt}">${ic('eye')}</button><button class="btn icon" data-aa="${s.id}" aria-label="${a.approve}">${ic('check')}</button><button class="btn icon" data-ar="${s.id}" aria-label="${a.reject}">${ic('x')}</button><button class="btn icon" data-ad="${s.id}" aria-label="${a.del}">${ic('trash')}</button></div>`).join('')||`<small>${$('arev').checked?a.noSubs:a.noPend}</small>`;
};
$('arev').addEventListener('change',drawA);
$('al').addEventListener('click',async e=>{
let b=e.target.closest('button');
if(!b){const r=e.target.closest('.arow');b=r&&r.querySelector('[data-av]');if(!b)return}
const id=b.dataset.av||b.dataset.aa||b.dataset.ar||b.dataset.ad;
const s=AS.find(x=>x.id===id);
if(!s)return;
if(b.dataset.av){
const data=s.img_kind==='url'?{signedUrl:s.img_path}:(await sb.storage.from('submissions').createSignedUrl(s.img_path,300)).data;
const ex=(s.extra||[]).map(imgSrc).filter(Boolean);
const d=document.createElement('dialog');d.setAttribute('aria-labelledby','avh');
d.innerHTML=`<div class="tgh"><h2 id="avh">${esc(s.title)}</h2><button class="btn icon" type="button" data-x aria-label="${esc(t.close)}">${ic('x')}</button></div>${data?`<img src="${esc(data.signedUrl)}" alt="" style="width:100%;border-radius:12px">`:''}${ex.length?`<div class="imgpick">${ex.map(u=>`<img src="${esc(u)}" alt="" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px">`).join('')}</div>`:''}<p><b>${esc(s.short)}</b></p>${paras(s.body).map(x=>`<p>${esc(x)}</p>`).join('')}<small class="hint">${a.status+(a[s.status]||s.status)} · ${a.topicL+nameOf(s.cat)} · ${a.submitted+new Date(s.created_at).toLocaleString(lang)}${(s.related||[]).length?' · '+t.relT+': '+s.related.map(r=>{const w=WIKI.find(x=>x.id===r);return w?w.title:r}).map(esc).join(', '):''}</small>`;
document.body.appendChild(d);
d.addEventListener('close',()=>d.remove());
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()});
d.showModal();
}else if(b.dataset.aa){
const wid=slug(s.title);
if(!wid||WIKI.some(w=>w.id===wid||w.title.toLowerCase()===s.title.toLowerCase())){$('aerr').textContent=a.dupTitle;return}
b.disabled=true;
let src='',mp='';
if(s.img_kind==='url'){if(!/^https:\/\//.test(s.img_path)){b.disabled=false;$('aerr').textContent=a.failed+'img';return}src=s.img_path}
else{
const dl=await sb.storage.from('submissions').download(s.img_path);
if(dl.error){b.disabled=false;fail(dl);return}
const ext=(dl.data.type.split('/')[1]||'jpg').replace('jpeg','jpg');mp=crypto.randomUUID()+'.'+ext;
const up=await sb.storage.from('media').upload(mp,dl.data,{contentType:dl.data.type});
if(up.error){b.disabled=false;fail(up);return}
src=sb.storage.from('media').getPublicUrl(mp).data.publicUrl;
}
const xs=(s.extra||[]).filter(u=>/^(photo:|https:\/\/)/.test(u));
const row={id:wid,cat:s.cat,title:s.title,short:s.short,body:paras(s.body),...(xs.length?{photos:xs}:{}),img_src:src,img_credit:s.img_kind==='url'?((WIKI.find(w=>w.img&&w.img.src===src)||{}).img||{}).credit||null:null,img_alt:s.title,related:s.related||[],...(s.tags&&s.tags.length?{tags:s.tags}:{})};
const r=await sb.from('wiki_articles').insert(row);
if(r.error){if(mp)await sb.storage.from('media').remove([mp]);b.disabled=false;fail(r);return}
if(fail(await sb.from('article_submissions').update({status:'approved'}).eq('id',s.id))){b.disabled=false;return}
wikiReady=loadWiki();await wikiReady;
$('aerr').textContent='';
await draw();
toast(a.sApp);
}else if(b.dataset.ar){
const prev=s.status;
const set=async st=>{if(fail(await sb.from('article_submissions').update({status:st}).eq('id',s.id)))return;await draw()};
flushUndo();
await set('rejected');
toast(a.sRej,()=>set(prev));
}else if(b.dataset.ad){
cut(b,s.id,a.sDel,async()=>{if(fail(await sb.from('article_submissions').delete().eq('id',s.id)))return;if(s.img_kind==='upload')await sb.storage.from('submissions').remove([s.img_path])});
}
});
$('mx').addEventListener('click',()=>{resetM();$('mok').textContent=''});
await draw();
}
};

function tagPicker(cur){
const t=T();
let d=$('tgd');
if(!d){d=document.createElement('dialog');d.id='tgd';document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x],a'))d.close()})}
d.setAttribute('aria-labelledby','tgdh');
d.innerHTML=`<div class="tgh"><h2 id="tgdh">${t.tagsL}</h2><button class="btn icon" type="button" data-x aria-label="${esc(t.close)}">${ic('x')}</button></div><input type="search" id="tgq" placeholder="${esc(t.tagSearch)}" aria-label="${esc(t.tagSearch)}" autocomplete="off"><div class="chips wrap" id="tgl"></div>`;
const l=[...tagCounts('all')].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
const draw=()=>{const q=$('tgq').value.trim().toLowerCase();const v=l.filter(([x])=>!q||(x+' '+TX(x)).toLowerCase().includes(q));$('tgl').innerHTML=v.length?v.map(([x,n])=>`<a class="chip${x===cur?' on':''}" href="${x===cur?'#photos':'#tag/'+encodeURIComponent(x)}"${x===cur?` aria-current="true" aria-label="${esc(t.rmTag.replace('{x}',tagL(x)))}"`:''}>${esc(tagL(x))} <small>${n}</small>${x===cur?ic('x'):''}</a>`).join(''):`<p class="hint">${t.none}</p>`};
$('tgq').addEventListener('input',draw);
draw();
d.showModal();
}

const searchItems=(dd,t)=>[
...PUB.map(p=>({cat:p.cat,t:TX(p.t),k:t.photo,b:p.b?TX(p.b):'',h:null,s:p.s,user:true,tags:p.tags,rel:relOf(p.rel)})),
...WIKI.map(w=>({cat:w.cat,tags:w.tags||[],t:TX(w.title),k:t.article,b:TX(w.short),h:'#wiki/'+w.id,s:w.img?.src})),
...(dd.err?[]:dd.meetings).map(m=>({cats:dd.links.filter(l=>l.meeting_id===m.id).map(l=>(WIKI.find(w=>w.id===l.article_id)||{}).cat),t:TX(m.title),k:t.meeting+' · '+fmt(m.meeting_date),b:TX(plain(m.body)),h:'#council/'+m.id,ic:'bank'}))
].sort(byT);
const hitQ=(i,s)=>!s||(i.t+' '+i.b+' '+(i.tags||[]).map(x=>x+' '+TX(x)).join(' ')).toLowerCase().includes(s);
let pendingQ='';
async function search(cat){
const t=T(),tok=tokn;
const dd=await getData();
if(tok!==tokn)return;
const MT=dd.err?[]:dd.meetings;
await prep([...PUB.flatMap(p=>[p.t,p.b,...p.tags]),...WIKI.flatMap(w=>[w.title,w.short]),...MT.flatMap(m=>[m.title,plain(m.body)])]);
if(tok!==tokn)return;
app.innerHTML=`<h1>${cat==='all'?t.search:nameOf(cat)}</h1><input id="q" type="search" aria-label="${t.ph}" placeholder="${t.ph}" autocomplete="off"><div class="chips">`+
['all',...CATS.map(c=>c.id)].map(id=>`<a class="chip ${id===cat?'on':''}" href="#search-${id}">${nameOf(id)}</a>`).join('')+`</div><div id="tg" class="chips"></div><div id="res"></div>`;
const q=$('q');
const res=$('res');
const items=searchItems(dd,t);
const drawTags=s=>{
const l=[...tagCounts(cat)].filter(([x])=>!s||(x+' '+TX(x)).toLowerCase().includes(s)).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,8);
$('tg').innerHTML=l.length?`<span class="lbl">${t.tagsL}</span>`+l.map(([x,n])=>`<a class="chip" href="#tag/${encodeURIComponent(x)}">${esc(tagL(x))} <small>${n}</small></a>`).join(''):'';
};
const draw=()=>{
const s=q.value.trim().toLowerCase();
drawTags(s);
const out=items.filter(i=>(cat==='all'||i.cat===cat||(i.cats||[]).includes(cat))&&hitQ(i,s));
res.innerHTML=out.length?out.map(i=>card(i.ic||iconOf(i.cat),i.t,i.k,i.b,i.h,i.s,'res',i.user?` role="button" tabindex="0" data-k="${items.indexOf(i)}"`:'')).join(''):`<div class="none"><p>${t.none}</p><p>${t.noneHint}</p></div>`;
};
q.addEventListener('input',draw);
const open=e=>{const c=e.target.closest('[data-k]');if(c)showPhoto(items[+c.dataset.k])};
res.addEventListener('click',open);
res.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const c=e.target.closest('[data-k]');if(c){e.preventDefault();open(e)}}});
if(pendingQ){q.value=pendingQ;pendingQ='';q.focus()}
draw();
if(wantQ){wantQ=false;q.focus()}
}

function nav(){
tabs.setAttribute('aria-label',T().menu);
tabs.innerHTML=SECTIONS.map(s=>
`<a href="#${s}"${s===cur&&!page?' aria-current="page"':''}>${ic(ICON[s])}<span>${T()[s]}</span></a>`).join('');
}

function renderDrawer(){
const t=T();
const items=['account','contribute','contribute-articles',...(isAdmin?['admin']:[]),'|','access','about','faq'];
drawer.innerHTML=`<div class="dh"><b>${t.menu}</b><button id="closeBtn" class="btn icon" aria-label="${t.close}">${ic('x')}</button></div>`+
items.map(p=>p==='|'?'<hr>':`<a class="item" href="#${p}"${page===p?' aria-current="page"':''}>${ic(PICON[p])}${p==='admin'?t.ad.admin:t[p]}</a>`).join('');
$('closeBtn').addEventListener('click',()=>setDrawer(false));
menuBtn.setAttribute('aria-label',t.menu);
drawer.setAttribute('aria-label',t.menu);
}

function setDrawer(open){
drawer.classList.toggle('open',open);
scrim.classList.toggle('open',open);
app.inert=open;tabs.inert=open;
menuBtn.setAttribute('aria-expanded',open);
if(open){setLang(false);$('closeBtn').focus()}else if(drawer.contains(document.activeElement))menuBtn.focus();
}

function setLang(open){
langMenu.hidden=!open;
langBtn.setAttribute('aria-expanded',open);
}

function renderLang(){
const cl=LANGS.find(l=>l[0]===lang);
flag.textContent=cl[1];$('lcode').textContent=cl[0].toUpperCase();
langBtn.setAttribute('aria-label',cl[2]);
langMenu.innerHTML=LANGS.map(l=>`<li><button data-l="${l[0]}"${l[0]===lang?' aria-current="true"':''}><span class="f">${l[1]}</span>${l[2]}${l[0]===lang?`<span class="ck">${ic('check')}</span>`:''}</button></li>`).join('');
}

async function route(){
flushUndo();
if(!sdd.hidden)setSearch(false);
if(curMap){curMap.remove();curMap=null}
const n=++tokn;
document.querySelectorAll('dialog[open]').forEach(d=>d.close());
if(!app.innerHTML)app.innerHTML=`<div class="none">${T().loading}</div>`;
const slow=await Promise.race([wikiReady.then(()=>0),new Promise(r=>setTimeout(()=>r(1),4000))]);
if(slow)wikiReady.then(()=>route());
if(n!==tokn)return;
let h=location.hash.slice(1)||'council';
if(h!==hNow){hPrev=hNow;hNow=h}
page='';
if(h.startsWith('search-')){
let c=h.slice(7);
if(c!=='all'&&!CATS.some(x=>x.id===c))c='all';
page='search';
back.hidden=false;brand.hidden=true;
back.href='#'+cur;
back.innerHTML=ic('arrow-left')+T().back;
search(c);
}else if(h.startsWith('photos/')){
const[c,sk]=h.slice(7).split('/');
let skip='';try{skip=decodeURIComponent(sk||'')}catch{}
h='photos';cur='photos';
back.hidden=true;brand.hidden=false;
views.photos('',CATS.some(x=>x.id===c)?c:'all',skip);
}else if(h.startsWith('tag/')){
let nm='';try{nm=decodeURIComponent(h.slice(4))}catch{}
cur='photos';
back.hidden=true;brand.hidden=false;
views.photos(nm);
}else if(h==='map'||h.startsWith('map/')){
cur='photos';
const f=h.slice(4).split(',').map(Number);
const from=h!=='map'&&hPrev&&!hPrev.startsWith('map')?hPrev:'';
back.hidden=!from;brand.hidden=!!from;
if(from){back.href='#'+from;back.innerHTML=ic('arrow-left')+T().back}
views.map((f.length===2||f.length===4)&&validLL(f[0],f[1])&&validLL(f[f.length-2],f[f.length-1])?f:null);
}else if(h.startsWith('council/')){
cur='council';
back.hidden=false;brand.hidden=true;
back.href='#council';
back.innerHTML=ic('arrow-left')+T().back;
meetingArticle(h.slice(8));
}else if(h.startsWith('wiki/')){
cur='wiki';
back.hidden=false;brand.hidden=true;
back.href='#wiki';
back.innerHTML=ic('arrow-left')+T().back;
let wid=h.slice(5);try{wid=decodeURIComponent(wid)}catch{}
wikiArticle(wid);
}else if(PAGES.includes(h)){
page=h;
back.hidden=false;brand.hidden=true;
back.href='#'+cur;
back.innerHTML=ic('arrow-left')+T().back;
pages[h]();
}else{
if(!SECTIONS.includes(h))h='council';
cur=h;
back.hidden=true;brand.hidden=false;
views[h]();
}
document.title=(h.startsWith('wiki/')?TX((WIKI.find(x=>x.id===h.slice(5))||{}).title||'')||T().wiki:h==='search-all'?T().search:h.startsWith('search-')?(CATS.some(x=>x.id===h.slice(7))?nameOf(h.slice(7)):T().search):(T()[PAGES.includes(h)||SECTIONS.includes(h)?h:'council']||T().ad.admin))+' · Our Streets Trenton';
if(h.startsWith('tag/')){let n=T().photos;try{n=tagL(decodeURIComponent(h.slice(4)))}catch{}document.title=n+' · Our Streets Trenton'}
if(h==='wiki'||h==='photos'||h.startsWith('map')||h.startsWith('search-')||h.startsWith('tag/'))app.dataset.wide='1';else delete app.dataset.wide;
nav();
renderDrawer();
renderLang();
renderHint();
$('footLink').textContent=T().access;
$('searchBtn').setAttribute('aria-label',T().search);
setDrawer(false);
setLang(false);
document.documentElement.lang=lang;
window.scrollTo(0,0);
if(!first)app.focus({preventScroll:true});
first=false;
}

$('skip').textContent=T().skip;
$('skip').addEventListener('click',()=>app.focus());
let wantQ=false;
const go=h=>{if(location.hash==='#'+h)route();else location.hash=h};
const sdd=$('sdd'),sq=$('sq'),sres=$('sres'),sBtn=$('searchBtn');
let sItems=[];
const setSearch=open=>{
sdd.hidden=!open;sBtn.setAttribute('aria-expanded',open);
if(!open)return;
const t=T();sq.placeholder=t.ph;sq.setAttribute('aria-label',t.ph);sq.value='';sres.innerHTML='';sq.focus();
getData().then(dd=>{sItems=searchItems(dd,T());drawS()});
};
const drawS=()=>{
const t=T(),s=sq.value.trim().toLowerCase();
if(!s){sres.innerHTML='';return}
const out=sItems.filter(i=>hitQ(i,s)).sort((a,b)=>b.t.toLowerCase().includes(s)-a.t.toLowerCase().includes(s));
sres.innerHTML=(out.length?out.slice(0,6).map(i=>card(i.ic||iconOf(i.cat),i.t,i.k,'',i.h,i.s,'res h3',i.user?` role="button" tabindex="0" data-k="${sItems.indexOf(i)}"`:'')).join(''):`<p class="hint">${t.none}</p>`)+(out.length>6?`<div class="more"><a class="btn" href="#search-all" data-all>${t.more} (${out.length})</a></div>`:'');
};
sq.addEventListener('input',drawS);
sq.addEventListener('keydown',e=>{
if(e.key==='Escape'){setSearch(false);sBtn.focus()}
else if(e.key==='Enter'){e.preventDefault();pendingQ=sq.value.trim();setSearch(false);go('search-all')}
});
sres.addEventListener('click',e=>{
if(e.target.closest('[data-all]')){pendingQ=sq.value.trim();setSearch(false);return}
const c=e.target.closest('[data-k]');if(c){setSearch(false);showPhoto(sItems[+c.dataset.k]);return}
if(e.target.closest('a'))setSearch(false);
});
sres.addEventListener('keydown',e=>{if(e.key==='Escape'){setSearch(false);sBtn.focus()}else if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-k]')){e.preventDefault();e.target.click()}});
document.addEventListener('click',e=>{if(!sdd.hidden&&!e.target.closest('#sdd,#searchBtn'))setSearch(false)});
sBtn.addEventListener('click',e=>{if(location.hash==='#search-all'&&$('q')){e.preventDefault();$('q').focus();return}e.preventDefault();setSearch(sdd.hidden)});
menuBtn.addEventListener('click',()=>setDrawer(!drawer.classList.contains('open')));
scrim.addEventListener('click',()=>setDrawer(false));
drawer.addEventListener('click',e=>{if(e.target.closest('a.item'))setDrawer(false)});
langBtn.addEventListener('click',e=>{e.stopPropagation();setLang(langMenu.hidden)});
langMenu.addEventListener('click',e=>{
const b=e.target.closest('button');
if(!b)return;
lang=b.dataset.l;
// switching language re-renders the page, so carry over what was typed into a contribute form
if(page.startsWith('contribute'))keep=[...app.querySelectorAll('form input[id],form textarea[id],form select[id]')].filter(i=>i.value&&!['file','hidden'].includes(i.type)&&!['hp','ptag','prs'].includes(i.id)).map(i=>[i.id,i.value]);
$('skip').textContent=T().skip;
try{localStorage.setItem('lang',lang)}catch{}
route();
langBtn.focus();
});
document.addEventListener('click',e=>{if(!langMenu.hidden&&!e.target.closest('#langWrap'))setLang(false);});
document.addEventListener('keydown',e=>{
if(e.key!=='Escape')return;
if(!langMenu.hidden){setLang(false);langBtn.focus()}
else if(drawer.classList.contains('open'))setDrawer(false);
});
addEventListener('hashchange',route);
document.addEventListener('wheel',e=>{const c=e.target.closest('.chips:not(.wrap)');if(!c||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;const max=c.scrollWidth-c.clientWidth;if(e.deltaY<0?c.scrollLeft>0:c.scrollLeft<max-1){c.scrollLeft+=e.deltaY*(e.deltaMode===1?16:1);e.preventDefault()}},{passive:false});
nav();renderLang();
let wikiReady=loadWiki();

if(sb)sb.auth.onAuthStateChange((ev,s)=>{
if(ev==='PASSWORD_RECOVERY')authMode='newpw';
setTimeout(async()=>{
const nid=s?s.user.id:null;
if(ready&&nid===(user?user.id:null)){if(ev==='PASSWORD_RECOVERY')go('account');return}
await loadUser(s);
store=null;
ready=true;
if(authMode==='newpw'&&user){go('account');return}
if(user&&nextPage){const n=nextPage;nextPage='';go(n);return}
route();
},0);
});

route();
