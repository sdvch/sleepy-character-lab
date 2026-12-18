// 角色卡提示词。改版式、妆发、用光、参考图规则都从这里开始。

export const PROFILE_FIELDS = [
  { key: 'name', label: '姓名', placeholder: '例如 宋栖' },
  { key: 'gender', label: '性别', placeholder: '例如 女' },
  { key: 'age', label: '年龄', placeholder: '例如 24' },
  { key: 'region', label: '地区', placeholder: '例如 成都' },
  { key: 'height', label: '身高', placeholder: '例如 168 cm' },
  { key: 'occupation', label: '职业', placeholder: '例如 插画师' },
  { key: 'hobbies', label: '爱好', placeholder: '例如 摄影、夜跑' },
  { key: 'personality', label: '性格', placeholder: '例如 安静、观察力强' },
]

const PROMPT_EN_TEXT = {
  "姓名": "Name",
  "例如 宋栖": "e.g. Song Qi",
  "性别": "Gender",
  "例如 女": "e.g. female",
  "年龄": "Age",
  "例如 24": "e.g. 24",
  "地区": "Region",
  "例如 成都": "e.g. Chengdu",
  "身高": "Height",
  "例如 168 cm": "e.g. 168 cm",
  "职业": "Occupation",
  "例如 插画师": "e.g. illustrator",
  "爱好": "Hobbies",
  "例如 摄影、夜跑": "e.g. photography, night running",
  "性格": "Personality",
  "例如 安静、观察力强": "e.g. quiet, observant",
  "名字": "Name",
  "地域": "Region",
  "女性选角：以日系影视女主角的清透、柔美为默认审美，但参考图的脸型、眼型、肤色和发型优先，在参考图已有的轮廓内协调比例。正面让眉眼舒展，虹膜上下有自然眼睑包覆，唇线柔和；脸颊保留柔软体积，下颌转角往颏尖缓缓收拢。侧面让眉心至鼻梁的起伏细腻、鼻尖有清晰转折，唇峰与下巴衔接自然。": "Female casting: Use the clear, soft beauty of a heroine in Japanese film or television as the default aesthetic, while prioritizing the reference image’s face shape, eye shape, skin tone, and hairstyle. Balance proportions within the contours already present in the reference image. In the front view, keep the brow and eye area relaxed, with the upper and lower eyelids naturally framing the irises, and a soft lip line. Preserve gentle volume in the cheeks, with the jaw tapering gradually toward the chin. In profile, show subtle contours from the glabella to the bridge of the nose, a clearly defined turn at the nose tip, and a natural transition from the Cupid’s bow to the chin.",
  "男性选角：以参考图的骨相、五官比例和年龄感为准，保持眉骨、鼻梁、下颌线与颏部的清晰结构，正面、四分之三侧面和侧面都必须是同一张脸。皮肤保留真实毛孔与细微色差，不做塑料磨皮。侧面让眉心至鼻梁的起伏、鼻尖转折和下颌线清楚可读。": "Male casting: Follow the reference image’s bone structure, facial proportions, and apparent age. Keep the brow ridge, nose bridge, jawline, and chin clearly structured; the front, three-quarter, and profile views must show the same face. Preserve real skin pores and subtle variations in skin tone; avoid plastic-looking skin smoothing. In profile, make the contours from the glabella to the nose bridge, the turn at the nose tip, and the jawline clearly readable.",
  "选角：以参考图为唯一外貌依据，保持其脸型、五官比例、肤色、发型、体型和年龄感，不改变人物的性别特征；未指定的细节按参考图自然补足，不套用固定的性别审美模板。": "Casting: Use the reference image as the sole basis for appearance. Preserve its face shape, facial proportions, skin tone, hairstyle, body type, and apparent age, without changing the character’s sex characteristics. Fill in unspecified details naturally from the reference image; do not impose a fixed gender-based beauty template.",
  "素色运动内衣和平角运动短裤，赤足": "Plain sports bra and boxer-style athletic shorts, barefoot",
  "经典设定表": "Classic character sheet",
  "4:3 · 档案栏 + 三视图 + 细节": "4:3 · profile column + three views + details",
  "灰棚四格": "Gray studio, four panels",
  "3:2 · 大特写 + 三视图": "3:2 · large close-up + three views",
  "白底六格": "White background, six panels",
  "16:9 · 三视图 + 三个头部角度": "16:9 · three views + three head angles",
  "创作一张横版 4:3 游戏初始角色卡，目标 4K。把一位原创成年角色拍成可供后续换装复用的选角档案。人物的脸、发型、肤色、体型和年龄感以附件中的同一角色多张参考图为准；下面的文字资料只用来补足参考图没有说明的部分。": "Create a landscape 4:3 starter game character card, targeting 4K. Present one original adult character as a casting profile that can be reused for later outfit changes. Base the character’s face, hairstyle, skin tone, body type, and apparent age on the multiple reference images of the same character attached. Use the character information below only to fill in details the reference images do not establish.",
  "角色资料（设定依据，卡面只取年龄、地域、身高、职业和爱好）：\\n": "Character information (for design reference; show only age, region, height, occupation, and hobbies on the card):\\n",
  "角色资料：未提供，按参考图补足。": "Character information: Not provided; fill in from the reference images.",
  "参考图规则：附件是同一角色的多张参考图，可能包含不同角度、光线、半身或全身。综合所有图确认同一张脸、同一骨相、同一肤色、同一发型与发色、同一身高和体型；如果图之间有差异，以最清晰、最一致的特征为准，不要当成多个人，也不要平均成陌生人。所有视图都必须是同一个人，不换脸、不换族裔、不出现第二个人。参考图的背景、姿势、服装、文字和排版不复制；卡内统一穿": "Reference image rules: The attachments are multiple reference images of the same character and may show different angles, lighting, half-body views, or full-body views. Use all images together to establish the same face, bone structure, skin tone, hairstyle and hair color, height, and body type. Where the images differ, follow the clearest and most consistent features; do not treat them as different people or average them into an unfamiliar person. Every view must show the same person: no face swaps, changes in ethnicity, or second person. Do not copy the reference images’ backgrounds, poses, clothing, text, or layout. Throughout the card, dress the character in",
  "。痣、疤痕、耳饰、发缝等标志性细节保持在人物自身的同一侧。": "Keep distinctive details such as moles, scars, earrings, and hair parting on the same side of the character’s body.",
  "妆发与神情：依参考图造型，不改变发际线、发量和发色。缺省时保持干净素妆，不额外添加参考图没有的浓妆或饰品；眉色接近发色而略浅，睫毛在眼尾细细散开，眼线藏在睫毛根部，低饱和玫瑰唇保留自然唇纹。鬓发勾出面颊弧度，两眼清晰可见。目光安静专注，嘴唇自然放松，表情以角色性格为准。柔光均匀照亮眼周，留下鼻翼与下唇的细薄阴影，让五官本身读得清楚。": "Hair, makeup, and expression: Follow the reference images without changing the hairline, hair volume, or hair color. By default, use clean, minimal makeup; do not add heavy makeup or accessories absent from the reference images. Make the eyebrows close to the hair color but slightly lighter, fan the lashes subtly at the outer corners, keep eyeliner within the lash line, and preserve natural lip texture beneath a muted rose lip color. Let the side hair trace the curve of the cheeks, with both eyes clearly visible. Keep the gaze calm and focused, the lips naturally relaxed, and the expression true to the character’s personality. Light the eye area evenly with soft light, leaving thin shadows beside the nostrils and beneath the lower lip so the facial features read clearly.",
  "造型：全卡同一套无标识、哑光、不透的素色运动内衣和平角运动短裤，赤足。款色依参考图配色，缺省用石墨灰。发缝、发长、身体比例、衣物下缘及腰线高度在每幅都可对照。所有角色均为成年人，画面不出现裸露、性化或色情内容；运动内衣按中性的服装设计图处理。": "Outfit: Use the same plain, unbranded, matte, opaque sports bra and boxer-style athletic shorts throughout the card; barefoot. Follow the reference images’ color palette, or use graphite gray by default. Keep the hair parting, hair length, body proportions, garment hem, and waistline height consistent and comparable across every view. All characters are adults; show no nudity, sexualized content, or pornography. Treat the sports bra as part of a neutral clothing design sheet.",
  "严格执行固定的横版4:3角色设定表。按全页高度分配：页眉8%、主体88%、页脚4%。主体三栏宽23%、30%、47%。暖白纸底、墨黑衬线字、极细暖灰分隔线，紧凑窄栏沟。中右栏模块用细圆角边框，左上角嵌浅米色英文标签。": "Strictly follow the fixed landscape 4:3 character sheet layout. Allocate the full page height as follows: header 8%, main area 88%, footer 4%. Divide the main area into three columns with widths of 23%, 30%, and 47%. Use warm white paper, ink-black serif type, very fine warm-gray dividers, and narrow, compact column gutters. Use thin rounded borders around modules in the center and right columns, with pale beige English labels inset at the upper left.",
  "页眉左上 SLEEPYZONE / CHARACTER STUDIO；中间上行大号角色名「": "At the upper left of the header, place SLEEPYZONE / CHARACTER STUDIO; in the center, place the character name in large type on the top line: “",
  "」，下行小号疏排 INITIAL CHARACTER CARD；右侧以细竖线隔开，两行档案文字，上行 AGE、REGION、HEIGHT，下行 OCCUPATION、INTERESTS，依次取年龄 ": "”; beneath it, set INITIAL CHARACTER CARD in small, widely spaced type. On the right, separated by a thin vertical rule, place two lines of profile text: AGE, REGION, HEIGHT on the first line; OCCUPATION, INTERESTS on the second. Use, in order, age ",
  "、地域 ": "、region ",
  "、身高 ": "、height ",
  "、职业 ": "、occupation ",
  "、爱好 ": "、hobbies ",
  "；缺项用短横，过长时用简短关键词。页眉下方通栏细线。": "; use a dash for missing items and short keywords for entries that are too long. Add a fine rule across the page beneath the header.",
  "左栏贯穿主体全高：同一角色正面全身自然A姿，双臂稍离身，赤足双脚落地，完整发顶与足底。左缘竖直身高尺、虚线刻度和头身比；尺寸依角色设定。": "Left column, spanning the full height of the main area: a full-body front view of the same character in a natural A-pose, arms slightly away from the body, both bare feet on the ground, with the full top of the head and soles visible. Along the left edge, add a vertical height scale, dashed tick marks, and head-to-body ratio; size these according to the character design.",
  "中栏上下两块各约一半。上块 FULL BODY VIEWS，正面、左侧面、背面三个全身，由左至右等高并列。下块 BODY PROPORTIONS，中央是同套运动装的正面及侧面浅色人体比例线稿，两侧用细引线标身高、肩、胸、腰、胯和腿长。有数字的身体数据须标明“原创设定值”，无资料的部位只标名称。": "Center column: two blocks, each taking about half the height. Upper block, FULL BODY VIEWS: front, left profile, and back full-body views, aligned at equal height from left to right. Lower block, BODY PROPORTIONS: centered, light-colored proportional line drawings of the front and side views wearing the same athletic outfit. Use fine leader lines on both sides to mark height, shoulders, chest, waist, hips, and leg length. Label any numerical body measurements as “original design values”; where no measurements are provided, label the body part only.",
  "右栏从上到下严格三块，高度约31%、47%、22%。HEAD VIEWS 一行三幅等大头肩照：正面、四分之三侧面、严格侧面，后两幅均面朝画面左。DETAILS 共三行，首行三幅：眼部、颈肩锁骨、运动内衣正面；次行三幅：上衣侧缝、腰线与裤腰、短裤后侧剪裁；末行四幅：手、双脚、脚后跟、肤纹。窄白缝分隔，细节为中性设定资料。": "Right column: exactly three blocks from top to bottom, approximately 31%, 47%, and 22% of the height. HEAD VIEWS: one row of three equally sized head-and-shoulders images—front, three-quarter, and strict profile; the latter two both face screen left. DETAILS: three rows. First row, three images: eyes, neck/shoulders/collarbones, and front of the sports bra. Second row, three images: top side seam, waistline and shorts waistband, and rear-side cut of the shorts. Last row, four images: hand, both feet, heel, and skin texture. Separate images with narrow white gaps; present details as neutral design reference material.",
  "EXPRESSIONS (6) 横排六幅等宽脸部照片，相同机位、相同裁幅，下方依次印：平静、好奇、紧张、惊讶、坚定、放松。页脚顶边细线，左 SAME PERSON，中 SAME BODY，右 INITIAL CHARACTER CARD。所有视图服装、发型、骨相、身材与肤色统一。": "EXPRESSIONS (6): one horizontal row of six equally wide face images, with the same camera position and crop. Print these labels beneath them in order: calm, curious, tense, surprised, determined, relaxed. Add a fine rule along the top of the footer; place SAME PERSON at left, SAME BODY in the center, and INITIAL CHARACTER CARD at right. Keep the clothing, hairstyle, bone structure, figure, and skin tone consistent across all views.",
  "照明：大型柔光箱靠近镜头轴线、略偏左上，脸下方白板补亮眼窝与下颌；双眼有明亮高光，颧面柔亮，远侧脸颊留浅影，深色头发边缘与背景分明。中长焦透视，背景与肤色分离，织物保留细针纹。所有视图白平衡统一。": "Lighting: Place a large softbox near the camera axis, slightly above and to the left; use a white bounce board below the face to fill the eye sockets and jaw. Give both eyes bright catchlights, softly illuminate the cheekbones, leave a light shadow on the far cheek, and clearly separate the edges of dark hair from the background. Use a medium-to-long focal length perspective, separate the background from the skin tone, and preserve the fabric’s fine knit texture. Keep white balance consistent across all views.",
  "卡面不出现水印、logo、签名或与设定无关的装饰文字；没有资料的数值不要编造。": "Do not put watermarks, logos, signatures, or decorative text unrelated to the design on the card; do not invent numerical values for missing information.",
  "【补充生图要求】": "【Additional image-generation requirements】",
  "在固定版式内执行以下要求，要求本身不印在卡面。": "Apply the following requirements within the fixed layout; do not print the requirements themselves on the card.",
  "创作一张横版 3:2 的成年角色参考图，不是游戏卡面；画面不出现任何文字、标题、页眉、页脚、身高尺或边框。": "Create a landscape 3:2 adult character reference image, not a game character card. Show no text, title, header, footer, height scale, or border anywhere in the image.",
  "浅灰无缝摄影棚背景，柔和均匀的棚拍光；四个竖幅画面并排，左侧一个加宽，右侧三个等宽，幅与幅之间留极细的浅灰缝，不要黑色分割线。": "Use a seamless light-gray studio background and soft, even studio lighting. Arrange four portrait panels side by side: one wider panel on the left and three equally wide panels on the right. Leave very thin light-gray gaps between panels; do not use black divider lines.",
  "参考图规则：附件是同一角色的多张参考图，可能包含不同角度、光线、半身或全身。综合所有图确认同一张脸、同一骨相、同一肤色、同一发型与发色、同一身高和体型；如果图之间有差异，以最清晰、最一致的特征为准，不要当成多个人，也不要平均成陌生人。所有视图都必须是同一个人，不换脸、不换族裔、不出现第二个人。参考图的背景、姿势、服装、文字和排版不复制。": "Reference image rules: The attachments are multiple reference images of the same character and may show different angles, lighting, half-body views, or full-body views. Use all images together to establish the same face, bone structure, skin tone, hairstyle and hair color, height, and body type. Where the images differ, follow the clearest and most consistent features; do not treat them as different people or average them into an unfamiliar person. Every view must show the same person: no face swaps, changes in ethnicity, or second person. Do not copy the reference images’ backgrounds, poses, clothing, text, or layout.",
  "角色资料（只作为设定依据，不印在画面）：\\n": "Character information (for design reference only; do not print in the image):\\n",
  "造型：经典设定表、灰棚四格和白底六格统一使用经典角色卡服装——": "Outfit: The classic sheet, gray studio, and white lineup templates all use the classic character-card outfit—",
  "；不穿睡袍、蕾丝、背心或其他外衣；首饰只保留参考图已有的耳饰和项链，不新增品牌。保持成年、非裸露、非性化。": "; no sleepwear, lace, tank tops, or other outerwear. Keep only earrings and necklaces already present in the reference images; add no new brands. Keep the character adult, clothed, and nonsexualized.",
  "妆发：依参考图，保持发际线、发量、发色和发型；干净自然妆，眉眼清晰，皮肤保留真实纹理；不要新增参考图没有的浓妆或饰品。": "Hair and makeup: Follow the reference images, preserving the hairline, hair volume, hair color, and hairstyle. Use clean, natural makeup, clearly defined brows and eyes, and realistic skin texture. Do not add heavy makeup or accessories absent from the reference images.",
  "四个竖幅从左到右：": "Four portrait panels from left to right:",
  "1) 大特写：占左侧加宽竖幅，头部到胸口，正面看镜头，完整发际线、五官、颈肩和锁骨；柔和眼神光，同一张脸。": "1) Large close-up: In the wider left panel, show the head through the chest, facing the camera. Include the complete hairline, facial features, neck, shoulders, and collarbones; use soft eye catchlights and preserve the same face.",
  "2) 正面全身：完整发顶到足底，双脚落地，双臂自然下垂或微离身，站姿平静；人物居中。": "2) Front full-body: Include the full top of the head through the soles, with both feet on the ground and arms hanging naturally or slightly away from the body. Center the character in the panel.",
  "3) 侧面全身：身体侧向画面左，脸可微转向镜头或保持侧看；完整全身，与正面同一人。": "3) Side full-body: Turn the body toward screen left; the face may turn slightly toward the camera or remain in profile. Show the complete body and the same person as in the front view.",
  "4) 背面全身：完整后脑、背部、腿和足底；不要转身看镜头。": "4) Back full-body: Show the complete back of the head, back, legs, and soles; do not turn to look at the camera.",
  "各幅人物比例一致，四格高度对齐；背景连续浅灰；不要文字、水印、logo、品牌标志、签名、边框、标题或装饰。": "Keep character scale consistent and align the four panels vertically. Continue the light-gray background across them. No text, watermarks, logos, brand marks, signatures, borders, titles, or decorations.",
  "不要出现第二个人、重复人物、错误手指或多余肢体。": "Do not show a second person, duplicate figures, malformed fingers, or extra limbs.",
  "在固定模板内执行以下要求，要求本身不印在画面。": "Apply the following requirements within the fixed template; do not print the requirements themselves in the image.",
  "创作一张横版 16:9 的成年角色参考图，不是游戏卡面；画面不出现任何文字、标题、页眉、页脚、身高尺或边框。": "Create a landscape 16:9 adult character reference image, not a game character card. Show no text, title, header, footer, height scale, or border anywhere in the image.",
  "纯白无缝摄影棚背景，明亮均匀的棚拍光；六个竖幅画面等距排列，左侧三格全身，右侧三格头部和肩部；幅与幅之间留细窄白缝，不要黑色边框。": "Use a seamless pure-white studio background and bright, even studio lighting. Arrange six portrait panels at even intervals: three full-body panels on the left and three head-and-shoulders panels on the right. Leave narrow white gaps between panels; do not use black borders.",
  "；不穿背心、外衣、泳装或额外饰品；首饰只保留参考图已有的耳饰和项链。保持成年、非裸露、非性化。": "; no tank tops, outerwear, swimwear, or extra accessories. Keep only earrings and necklaces already present in the reference images. Keep the character adult, clothed, and nonsexualized.",
  "六个竖幅从左到右：": "Six portrait panels from left to right:",
  "1) 正面全身：完整发顶到足底，双脚落地，双臂自然下垂或微离身。": "1) Front full-body: Include the full top of the head through the soles, with both feet on the ground and arms hanging naturally or slightly away from the body.",
  "2) 侧面全身：身体朝画面左，完整全身，与正面同一人。": "2) Side full-body: Turn the body toward screen left, show the complete body, and preserve the same person as in the front view.",
  "3) 背面全身：完整后脑、背部、腿和足底；不要转身看镜头。": "3) Back full-body: Show the complete back of the head, back, legs, and soles; do not turn to look at the camera.",
  "4) 正面头部和肩部特写：完整发际线、五官、颈肩和锁骨，正面看镜头。": "4) Front head-and-shoulders close-up: Include the complete hairline, facial features, neck, shoulders, and collarbones, facing the camera.",
  "5) 四分之三侧面头部和肩部特写：同一张脸，清楚展示鼻梁、颧骨和下颌线。": "5) Three-quarter head-and-shoulders close-up: Show the same face, clearly revealing the nose bridge, cheekbones, and jawline.",
  "6) 背面头部、后脑和肩部：完整后脑、发缝和发尾，不要转身看镜头。": "6) Rear view of head and shoulders: Show the complete back of the head, hair parting, and hair ends; do not turn to look at the camera.",
  "左三格等宽等高；右三格略宽、等高；所有画面同一个人、同一服装、同一发型、同一肤色；不要文字、水印、logo、品牌标志、签名、边框、标题或装饰。": "Make the three left panels equal in width and height; make the three right panels slightly wider and equal in height. Show the same person, outfit, hairstyle, and skin tone in every panel. No text, watermarks, logos, brand marks, signatures, borders, titles, or decorations.",
  "发型": "Hairstyle",
  "长度、分缝、刘海、发色、质感与造型": "Length, parting, bangs, hair color, texture, and styling",
  "服装": "Outfit",
  "廓形、单品、层次、面料、细节与配色": "Silhouette, garments, layers, fabric, details, and color palette",
  "鞋履": "Shoes",
  "鞋型、鞋头、鞋跟、材质、颜色与细节": "Shoe style, toe, heel, material, color, and details",
  "姿势": "Pose",
  "姿势、机位、构图与情绪": "Pose, camera angle, composition, and mood",
  "长度": "Length",
  "刘海": "Bangs",
  "质感": "Texture",
  "发色": "Hair color",
  "造型": "Styling",
  "廓形": "Silhouette",
  "单品": "Garments",
  "层次": "Layers",
  "面料": "Fabric",
  "细节": "Details",
  "配色": "Color palette",
  "鞋型": "Shoe style",
  "鞋头": "Toe",
  "鞋跟": "Heel",
  "材质": "Material",
  "颜色": "Color",
  "机位": "Camera angle",
  "构图": "Composition",
  "情绪": "Mood",
  "分析附件里的成年人物参考图（可能是同一角色的多张图），提取发型、服装、鞋履、姿势四类素材，供角色设计库复用。": "Analyze the attached reference image or images of an adult character, which may show the same character in multiple images. Extract four asset types—hairstyle, outfit, shoes, and pose—for reuse in the character design asset library.",
  "忽略图上的身高尺、文字、边框、水印和其他排版，只看人物本身；如果有多人，只分析画面主体那一个人。": "Ignore height scales, text, borders, watermarks, and other layout elements in the images; look only at the character. If multiple people appear, analyze only the main subject.",
  "只描述画面里能确认的内容，不编造品牌、材质、版型或看不见的细节；不要复制品牌标志、文字或徽章。": "Describe only what is visible and verifiable. Do not invent brands, materials, cuts, or hidden details; do not copy brand marks, text, or emblems.",
  "忽略人物身上的工牌、挂绳、工作牌、平板、书、手机、杯子、包和手持道具；不要把它们的名称写进发型、服装、鞋履或姿势字段，也不要把它们当作服装的一部分。": "Ignore ID badges, lanyards, work badges, tablets, books, phones, cups, bags, and handheld props on the character. Do not name them in the hairstyle, outfit, shoes, or pose fields, and do not treat them as part of the outfit.",
  "服装和鞋履在参考图里通常是一体的：服装的 desc、prompt 和 fields 可以描述整套造型里的鞋履，因为服装素材图会和鞋一起展示；鞋履另外单独提取一份，用于角色图里替换。": "The outfit and shoes in a reference image are usually part of one look: the outfit’s desc, prompt, and fields may describe the shoes in the full look because the outfit asset image will display them together. Extract the shoes separately as well so they can be replaced in a character render.",
  "鞋履这一类只描述鞋子本身（鞋型、鞋头、鞋跟、材质、颜色、结构、细节、袜饰）；如果参考图没有露出鞋子，鞋履写“未露出鞋履”，不要编造具体款式。": "For the shoes category, describe only the shoes themselves: style, toe, heel, material, color, construction, details, and sock adornments. If the shoes are not visible in the reference images, write “shoes not visible” for shoes; do not invent a specific style.",
  "第一张附件是主参考：姿势、机位和构图以第一张为准；其他附件只用于交叉确认同一角色的脸、发型、服装和鞋履细节，不要用其他图替换主参考的姿势。": "The first attachment is the primary reference. Base the pose, camera angle, and composition on the first image. Use the other attachments only to cross-check the same character’s face, hairstyle, outfit, and shoe details; do not replace the primary reference’s pose with a pose from another image.",
  "姿势只描述身体姿态，不描述手里拿着什么。": "Describe only the body posture for pose; do not describe anything held in the hands.",
  "参考图可能是角色卡或拼图；只提取其中一套最完整的发型、服装、鞋履和姿势。": "The reference images may be a character card or collage. Extract only one most complete set of hairstyle, outfit, shoes, and pose.",
  "每类给出：中文短名 name、英文短名 nameEn、整理后的中文描述 desc、可直接复用的英文 prompt 片段、标签 tags，以及 fields 里的结构化字段。": "For each category, provide a short Chinese name in name, a short English name in nameEn, a polished Chinese description in desc, a directly reusable English prompt fragment, tags, and structured fields.",
  "英文 prompt 用逗号分隔的短语，只描述该类；发型、服装和鞋履不要带入人物身份、背景和画质词；姿势可以保留机位词。": "Write the English prompt as comma-separated phrases describing only that category. Do not include character identity, background, or image-quality terms in the hairstyle, outfit, or shoes prompts; the pose prompt may include camera-angle terms.",
  "内容保持中性、非性化；不描述裸露、性行为或未成年人的身体。": "Keep the content neutral and nonsexualized. Do not describe nudity, sexual acts, or the bodies of minors.",
  "发型资料：": "Hairstyle information:",
  "服装资料：": "Outfit information:",
  "鞋履资料：": "Shoe information:",
  "姿势资料：": "Pose information:",
  "素材资料：": "Asset information:",
  "英文 prompt：": "English prompt:",
  "最终检查：不出现工牌、挂绳、工作牌、平板、书、手机、杯子、包或任何手持道具；即使参考图或资料提到，也不要画出来。": "Final check: Do not show ID badges, lanyards, work badges, tablets, books, phones, cups, bags, or any handheld props, even if they appear in the reference images or are mentioned in the information provided.",
  "生成一张 3:4 竖版、暖白背景的发型素材库展示图。": "Generate a 3:4 portrait asset library image of a hairstyle against a warm-white background.",
  "综合附件中同一角色的多张参考图，把其中的发型复刻到一具光滑、无五官的米白色人台头和肩颈上。": "Use the multiple reference images of the same character together to recreate the hairstyle on the head, neck, and shoulders of a smooth, featureless ivory mannequin.",
  "四分之三正面视角，完整展示长度、分缝、刘海、层次、发色和发质。": "Use a front three-quarter view that fully shows the length, parting, bangs, layers, hair color, and hair texture.",
  "只参考发型；不同参考图之间的差异以最清晰、最一致的发型为准；不要复制参考图的人物脸、皮肤、服装、姿势、背景、文字、排版、身高尺或边框。": "Use the references only for the hairstyle. Where reference images differ, follow the clearest and most consistent hairstyle. Do not copy the reference character’s face, skin, outfit, pose, background, text, layout, height scale, or border.",
  "人台没有眼睛、鼻子、嘴、皮肤纹理，也没有身体；不要出现真人。": "The mannequin has no eyes, nose, mouth, skin texture, or body. Do not show a real person.",
  "人台没有手，不要出现工牌、挂绳、工作牌、平板、书、手机、杯子、包或任何手持道具。": "The mannequin has no hands. Do not show ID badges, lanyards, work badges, tablets, books, phones, cups, bags, or any handheld props.",
  "暖白无缝背景，柔和均匀的棚拍光，头发结构和发丝清晰，主体居中。": "Use a seamless warm-white background and soft, even studio lighting. Show the hair structure and individual strands clearly, with the subject centered.",
  "不要文字、水印、logo、品牌标志、签名或额外道具。": "No text, watermarks, logos, brand marks, signatures, or extra props.",
  "生成一张 3:4 竖版、暖白背景的服装素材库展示图。": "Generate a 3:4 portrait asset library image of an outfit against a warm-white background.",
  "综合附件中同一角色的多张参考图，把其中的整套服装穿在隐形人台（ghost mannequin）上，正面全身，完整呈现廓形、层次、面料、配色、结构和细节。": "Use the multiple reference images of the same character together to dress an invisible ghost mannequin in the complete outfit. Show a front full-body view that fully presents the silhouette, layers, fabric, color palette, construction, and details.",
  "如果资料包含鞋履或属于服装的配饰（腰带、饰物），一起展示；没有资料的部位不要添加。": "If the information includes shoes or outfit accessories such as belts or ornaments, show them too. Do not add anything for which no information is provided.",
  "只展示服装、鞋履和属于服装的配饰；不要出现工牌、挂绳、工作牌、平板、书、手机、杯子、包或任何手持道具。": "Show only the outfit, shoes, and accessories belonging to the outfit. Do not show ID badges, lanyards, work badges, tablets, books, phones, cups, bags, or any handheld props.",
  "只参考服装；不同参考图之间的差异以最清晰、最完整的一套为准；不要复制参考图的人物脸、皮肤、头发、姿势、背景、文字、排版、身高尺或边框。": "Use the references only for the outfit. Where reference images differ, follow the clearest, most complete outfit. Do not copy the reference character’s face, skin, hair, pose, background, text, layout, height scale, or border.",
  "不出现人体、脸、头发或皮肤；服装保持自然穿着形态。": "Show no human body, face, hair, or skin. Keep the outfit in a natural worn shape.",
  "暖白无缝背景，柔和均匀的棚拍光，结构和材质清晰，主体居中。": "Use a seamless warm-white background and soft, even studio lighting. Show the construction and materials clearly, with the subject centered.",
  "生成一张 3:4 竖版、暖白背景的鞋履素材库展示图。": "Generate a 3:4 portrait asset library image of shoes against a warm-white background.",
  "综合附件中同一角色的多张参考图，把其中的鞋子复刻成一对独立的鞋履产品图：两只鞋并排或前后错落，四分之三侧面或侧面，完整展示鞋型、鞋头、鞋跟、鞋口、内里、材质、颜色、结构和细节。": "Use the multiple reference images of the same character together to recreate the shoes as a standalone product image of a pair. Place the two shoes side by side or staggered, in a three-quarter side view or profile, fully showing their style, toes, heels, openings, interiors, materials, colors, construction, and details.",
  "如果参考图是靴子，保留靴筒高度和靴型；如果是运动鞋，保留鞋底、鞋带和鞋面结构；如果是高跟鞋，保留跟型和鞋头。": "If the reference shows boots, preserve shaft height and boot shape. If it shows sneakers, preserve the sole, laces, and upper construction. If it shows high heels, preserve the heel shape and toe.",
  "只展示鞋子本身；不要出现真人的腿、脚、皮肤、袜子、服装、人物、头发、脸、姿势、背景、文字、排版、身高尺或边框。": "Show only the shoes. Do not show a real person’s legs, feet, skin, socks, outfit, character, hair, face, pose, background, text, layout, height scale, or border.",
  "鞋内保持干净，不要出现脚趾或身体；不要添加参考图没有的装饰、logo 或品牌标志。": "Keep the shoe interiors clean, with no toes or body parts visible. Do not add decorations, logos, or brand marks absent from the reference images.",
  "暖白无缝背景，柔和均匀的棚拍光，材质和结构清晰，主体居中。": "Use a seamless warm-white background and soft, even studio lighting. Show the materials and construction clearly, with the subject centered.",
  "生成一张 3:4 竖版、暖白背景的姿势素材库展示图。": "Generate a 3:4 portrait asset library image of a pose against a warm-white background.",
  "以附件第一张（主参考）的姿势、机位和构图为唯一姿势依据；其他参考图只用于确认同一个人。用一具中性、哑光灰、无五官的关节人偶复刻主参考的姿势，全身入画。": "Use only the pose, camera angle, and composition of the first attachment, the primary reference. Use other reference images only to confirm that they show the same person. Recreate the primary reference’s pose with a neutral, matte-gray, featureless articulated mannequin, shown full-body.",
  "清楚展示重心、四肢角度、手部位置、身体朝向和镜头视角；按资料的机位和构图。": "Clearly show the center of gravity, limb angles, hand positions, body orientation, and camera viewpoint. Follow the specified camera angle and composition.",
  "人偶没有头发、脸、服装身份或皮肤；不强调性别和解剖细节，肩、胸、腰、胯保持简洁平滑。": "The mannequin has no hair, face, outfit identity, or skin. Do not emphasize gender or anatomical details; keep the shoulders, chest, waist, and hips simple and smooth.",
  "人偶手里不要拿任何东西；不出现工牌、挂绳、工作牌、平板、书、手机、杯子、包或任何道具。": "Put nothing in the mannequin’s hands. Show no ID badges, lanyards, work badges, tablets, books, phones, cups, bags, or any props.",
  "只参考姿势；不同参考图之间的差异以最清晰、最完整的一张为准；不要复制参考图的人物、服装、背景、文字、排版、身高尺或边框。": "Use the references only for the pose. Where reference images differ, follow the clearest and most complete image. Do not copy the reference character, outfit, background, text, layout, height scale, or border.",
  "暖白无缝背景，柔和均匀的棚拍光，轮廓清晰，主体居中。": "Use a seamless warm-white background and soft, even studio lighting. Keep the silhouette clear and the subject centered.",
  "生成一张用于角色卡的身份参考图，3:4 竖版，目标 1086×1448 或更高。": "Generate an identity reference image for a character card in a 3:4 portrait format, targeting 1086×1448 or higher.",
  "画面只有一位原创成年角色；正面全身，自然站姿，双臂自然下垂，双脚落地；脸、发型和体型清晰。": "Show only one original adult character, front-facing and full-body in a natural standing pose, with arms hanging naturally and both feet on the ground. Show the face, hairstyle, and body type clearly.",
  "简洁的浅灰或米白无缝背景，柔和均匀的棚拍光，真实摄影质感；服装简洁、非暴露、非性化。": "Use a simple seamless light-gray or off-white background, soft and even studio lighting, and a realistic photographic look. Keep the clothing simple, nonrevealing, and nonsexualized.",
  "不要文字、水印、logo、边框、拼图、多视图、角色卡排版或夸张姿势；不要出现第二个人。": "No text, watermarks, logos, borders, collages, multiple views, character card layout, or exaggerated poses. Do not show a second person.",
  "角色设定：": "Character design:",
  "未指定设定时，默认为成年东亚角色，安静的日常气质。": "When no design is specified, default to an adult East Asian character with a quiet, everyday presence.",
  "所有角色均为成年人；不要生成未成年人、裸露或性化内容。": "All characters must be adults. Do not generate minors, nudity, or sexualized content.",
  "（未填写）": "(Not filled in)",
  "你是角色设定助手。根据下面已经填写的信息，补全其余字段，输出 JSON。": "You are a character design assistant. Based on the information already filled in below, complete the remaining fields and output JSON.",
  "第一步的参考图提示词（背景知识，用来保持角色设定一致）：\\n": "Step-one reference image prompt (background context for keeping the character design consistent):\\n",
  "第一步没有参考图提示词。": "No reference image prompt was provided in step one.",
  "如果本次附带了多张参考图，它们属于同一角色；只用来判断性别、年龄感、气质和造型线索；不要识别或复述真实人物身份，也不要照抄图上的文字。": "If multiple reference images are attached this time, they show the same character. Use them only to infer gender, apparent age, overall impression, and styling cues. Do not identify or repeat the identity of a real person, and do not copy text from the images.",
  "规则：": "Rules:",
  "- 不要修改已有非空字段；只补空字段。": "- Do not change existing nonempty fields; fill only empty fields.",
  "- name 必须与 region 的文化背景匹配：region 是日本 → 日式姓名（汉字或假名）；成都/中国 → 中文姓名；巴黎/法国 → 法文名；纽约/美国 → 英文名；地域不明确时，用与已有线索一致的姓名。": "- name must match the cultural context of region: Japan → a Japanese name in kanji or kana; Chengdu/China → a Chinese name; Paris/France → a French name; New York/United States → an English name. If the region is unclear, choose a name consistent with the existing clues.",
  "- 命名要有变化：不要反复使用同一地区最常见的姓名或同一套姓氏+名字组合；每次生成都应换一个不同的名字。": "- Vary the names: do not repeatedly use the most common names from the same region or the same surname-and-given-name combinations. Generate a different name each time.",
  "- age 必须是成年人（18–60 岁），写成数字或“24 岁”。": "- age must be an adult age (18–60), written as a number or in the form “24 years old”.",
  "- gender 与姓名、已有描述一致；没有线索时用“女”。": "- gender must be consistent with the name and existing description; use “female” if there are no clues.",
  "- height 与性别、年龄、地区协调，写成“168 cm”这样的形式。": "- height must suit the gender, age, and region, and be written in a form such as “168 cm”.",
  "- occupation、hobbies、personality 具体、简洁，与整体设定一致；personality 控制在 60 字以内。": "- Keep occupation, hobbies, and personality specific, concise, and consistent with the overall design. Limit personality to 60 Chinese characters.",
  "- 所有字段都要有值；输出 JSON，不要解释，不要 markdown 代码块。": "- Every field must have a value. Output JSON only, with no explanation or markdown code block.",
  "本次命名种子：": "Naming seed for this run:",
  "（只用于打散命名，不要输出种子）": "(Use only to vary the name; do not output the seed)",
  "已有角色姓名（name 不能与这些重复）：": "Existing character names (name must not duplicate any of these):",
  "上一轮结果：": "Previous result:",
  "已有信息：": "Existing information:",
  "生成一张新的角色图，不是角色卡。不要卡面排版、九宫格、多视图、文字标签、身高尺或边框。": "Generate a new character render, not a character card. Do not use a card layout, nine-panel grid, multiple views, text labels, height scale, or border.",
  "3:4 竖版，目标 4K；单人，全身或七分身，主体清晰。": "3:4 portrait format, targeting 4K; one person, full-body or three-quarter-length, with the subject clearly visible.",
  "附件第一张是角色身份参考（角色卡或用户上传的图）：保持同一张脸、同一骨相、同一肤色、同一身高和体型；可以沿用参考图的基础发型。不要复制参考图的排版、文字、背景、服装或多视图。": "The first attachment is the character identity reference, either a character card or an image uploaded by the user. Preserve the same face, bone structure, skin tone, height, and body type. You may retain the reference image’s basic hairstyle. Do not copy its layout, text, background, outfit, or multiple views.",
  "附件后面的图是本次选中的素材参考（发型 / 服装 / 鞋履 / 姿势）：只提取对应素材的轮廓、结构、颜色、材质和设计细节，用来忠实还原素材；不要复制素材图里的人台、人物、脸、背景、文字、姿势或排版，也不要把素材图当成第二个角色。身份和脸始终以第一张身份参考为准。": "The subsequent attachments are the selected asset references for this render (hairstyle / outfit / shoes / pose). Extract only the corresponding asset’s silhouette, construction, colors, materials, and design details to reproduce it faithfully. Do not copy the asset images’ mannequin, person, face, background, text, pose, or layout, and do not treat an asset image as a second character. Always base identity and face on the first identity reference.",
  "没有角色身份参考；附件是本次选中的素材参考（发型 / 服装 / 鞋履 / 姿势）：只提取对应素材的轮廓、结构、颜色、材质和设计细节，用来忠实还原素材；不要复制素材图里的人台、人物、脸、背景、文字、姿势或排版，也不要把素材图当成角色身份。角色的脸、肤色、身高和体型按下面的文字资料统一。": "There is no character identity reference. The attachments are the selected asset references for this render (hairstyle / outfit / shoes / pose). Extract only the corresponding asset’s silhouette, construction, colors, materials, and design details to reproduce it faithfully. Do not copy the asset images’ mannequin, person, face, background, text, pose, or layout, and do not treat an asset image as the character’s identity. Keep the character’s face, skin tone, height, and body type consistent with the written information below.",
  "没有身份参考：根据下面的素材和文字，生成一位原创成年角色；自行统一脸、发型、肤色、身高和体型。": "There is no identity reference. Use the assets and text below to generate one original adult character, establishing a consistent face, hairstyle, skin tone, height, and body type.",
  "所有角色均为成年人；服装完整、非暴露、非性化；不要内衣、泳装、裸露或性化姿势。": "All characters must be adults. Keep clothing complete, nonrevealing, and nonsexualized. No underwear, swimwear, nudity, or sexualized poses.",
  "角色资料：": "Character information:",
  "发型：": "Hairstyle:",
  "服装（含鞋履）：": "Outfit (including shoes):",
  "服装：如果没有指定服装，给角色穿一套简洁、日常、非暴露的服装（例如米色针织衫、长裤和便鞋），不要保持运动内衣。": "Outfit: If no outfit is specified, dress the character in a simple, everyday, nonrevealing outfit, such as a beige knit top, trousers, and casual shoes. Do not leave them in a sports bra.",
  "鞋履替换：用这双鞋替换服装自带的鞋——": "Shoe replacement: Replace the shoes included with the outfit with this pair—",
  "；服装本身保持不变，不要改变服装的款式、颜色和细节。": "; keep the outfit itself unchanged, including its style, colors, and details.",
  "鞋履：如果服装资料自带鞋履，保留它；如果没有服装或鞋履资料，搭配与服装协调的简洁日常鞋；不要赤足，不要只画袜子。": "Shoes: If the outfit information includes shoes, keep them. If neither outfit nor shoe information is provided, add simple everyday shoes that suit the outfit. Do not show bare feet or socks alone.",
  "姿势与机位：": "Pose and camera angle:",
  "姿势与机位：自然站姿或放松的三分之四站姿，全身或七分身可见。": "Pose and camera angle: A natural standing pose or relaxed three-quarter standing pose, with the full body or three-quarter-length figure visible.",
  "其他信息：": "Other information:",
  "场景与光线：默认简洁自然环境、柔和自然光、真实摄影质感；其他信息指定场景或风格时以其为准。": "Setting and lighting: By default, use a simple natural setting, soft natural light, and a realistic photographic look. If the other information specifies a setting or style, follow it.",
  "不要文字、水印、logo、品牌标志、签名、第二个人、重复人物、错误手指或多余肢体。": "No text, watermarks, logos, brand marks, signatures, second person, duplicate figures, malformed fingers, or extra limbs.",
  "姓 名": "Name",
  "忽略人物身上的工牌、挂绳、工作牌、平板、书、杯子、包和与造型无关的手持道具；不要把它们写进发型、服装、鞋履或姿势字段，也不要把它们当作服装的一部分。自拍/对镜自拍是例外：保留手机作为姿势的一部分，在 pose 字段描述持机手、手机位置和自拍姿态，selfie 字段填“是”；其他类型仍不要写入手机。不要描述手机品牌、型号或屏幕内容。": "Ignore ID badges, lanyards, work badges, tablets, books, cups, bags, and handheld props unrelated to the look; do not name them in the hairstyle, outfit, shoes, or pose fields, and do not treat them as part of the outfit. Selfies and mirror selfies are the exception: keep the phone as part of the pose, describe the phone-holding hand, phone position, and selfie posture in the pose field, and set the selfie field to “Yes”; still do not put the phone in the other asset types. Do not describe the phone’s brand, model, or screen content.",
  "姿势一般只描述身体姿态，不描述手里拿着什么；自拍/对镜自拍例外：描述持机手、手机位置及手机对脸/视线的遮挡，不写手机品牌、型号或屏幕内容。": "For pose, normally describe only body posture, not what is held in the hands. For a selfie or mirror selfie, describe the phone-holding hand, phone position, and the way the phone covers the face or sightline; do not describe the phone’s brand, model, or screen content.",
  "pose.fields 必须包含 selfie：主参考是自拍/对镜自拍（手机在手中、手机入镜或明显由自己持机拍摄）时填“是”；否则填“否”。selfie 只属于 pose 类型。": "The pose.fields object must include selfie: set it to “Yes” when the primary reference is a selfie or mirror selfie (the phone is held, in frame, or the shot is visibly taken by the subject); otherwise set it to “No”. selfie belongs only to the pose type.",
  "自拍姿势：保留一部中性、无品牌、无文字、无屏幕内容的手机模型；持机手、手机位置、遮挡关系和姿态以主参考为准。手机是姿势道具，不描述或绘制手机品牌、型号和屏幕内容。": "Selfie pose: keep one neutral, unbranded phone model with no text or screen content; the phone-holding hand, phone position, occlusion, and posture follow the primary reference. The phone is a pose prop; do not describe or draw its brand, model, or screen content.",
  "除自拍姿势所需的手机模型外，人偶手里不要拿任何其他东西；不出现工牌、挂绳、工作牌、平板、书、杯子、包或任何其他道具。": "Except for the phone model required by the selfie pose, put nothing else in the mannequin’s hands. Do not show ID badges, lanyards, work badges, tablets, books, cups, bags, or any other props.",
  "最终检查：除自拍姿势所需的手机模型外，不出现工牌、挂绳、工作牌、平板、书、杯子、包或任何其他手持道具；即使参考图或资料提到，也不要画出来。": "Final check: Except for the phone model required by the selfie pose, do not show ID badges, lanyards, work badges, tablets, books, cups, bags, or any other handheld props, even if they appear in the reference images or are mentioned in the information provided.",
  "自拍姿势：保留姿势素材中的手机（中性、无品牌、无文字、无屏幕内容）和持机手；手机是姿势的一部分，不得添加其他手持道具。": "Selfie pose: keep the phone from the pose asset (neutral, unbranded, no text, no screen content) and the phone-holding hand; the phone is part of the pose. Do not add any other handheld props.",
  "自拍": "Selfie",
  "套装参考": "Outfit reference",
  "3:2 · 三视图 + 套装拆解 + 色卡": "3:2 · Three views + outfit breakdown + palette",
  "创作一张横版 3:2 的成年角色套装参考图，目标 4K；不是游戏卡面，也不是以人体细节为主的设定表。重点是完整套装。": "Create a landscape 3:2 outfit reference sheet of an adult character, targeting 4K. This is not a game card and not a body-detail design sheet; the complete outfit is the focus.",
  "浅灰或暖白无缝摄影棚背景，柔和均匀的棚拍光，干净的服装目录 / 画册质感。": "Use a seamless light-gray or warm-white studio background, soft even studio lighting, and the clean look of a fashion catalog or lookbook.",
  "版式：左侧约一半放同一角色的正面、侧面、背面三张完整全身站姿，完整呈现从头顶到鞋底的套装、袜饰与鞋履；右侧约一半放同一套装的拆解、局部细节与色卡，排成整齐的模块网格。": "Layout: the left half shows the same character in three full-body views — front, side, and back — with the full outfit, legwear, and shoes visible from head to toe. The right half shows a breakdown of the same outfit, close-up details, and a color palette arranged in a tidy module grid.",
  "套装来源：沿用参考图中最清晰、最完整的一套穿搭——同一件上装、领口配饰、裙装/下装、袜饰、鞋履和套装自带的配饰。参考图有多套服装时选最完整的一套。不要换回素色运动内衣和平角短裤；不要补造参考图没有的单品、品牌、图案或材质。": "Outfit source: carry over the clearest, most complete outfit from the reference images — the same top, neckwear, skirt or lower garment, legwear, shoes, and accessories belonging to the look. If the reference images show several outfits, choose the most complete one. Do not revert to the plain sports bra and boxer shorts, and do not invent pieces, brands, patterns, or materials not present in the references.",
  "参考图规则：附件是同一角色的多张参考图或一张拼图；综合确认同一张脸、同一骨相、同一肤色、同一发型与发色、同一身高和体型。以最清晰、最一致的特征为准，不是多个人，也不平均成陌生人；不换脸、不换族裔、不出现第二个人。不要复制参考图的背景、姿势、文字和排版；套装按照上面的套装来源规则沿用。痣、疤痕、耳饰、发缝等细节保持在人物自身的同一侧。": "Reference images: the attachments are multiple images or one collage of the same character. Reconcile them into the same face, bone structure, skin tone, hairstyle, hair color, height, and body type. Where they differ, follow the clearest, most consistent features; they are not different people and must not be averaged into a stranger. Do not change the face or ethnicity; show no second person. Do not copy the reference backgrounds, poses, text, or layout; carry over the outfit according to the outfit-source rule above. Keep moles, scars, earrings, hair partings, and other identifying details on the same side of the body.",
  "左侧三张图必须是同一个人的正面、侧面、背面完整全身；服装、发型、肤色和体型一致，三张图等高。": "The three left views must show the same person from the front, side, and back in full body, with matching outfit, hairstyle, skin tone, and body type; make all three panels the same height.",
  "右侧拆解模块（必须与左侧穿着完全一致）：上装正面与背面（隐形人台，无人体）；领口、领结或领巾、袖口等局部特写；裙装或下装正面与背面（平铺或隐形人台）；连裤袜或袜饰展示（可用无头、无上半身的腿部截段，或平铺）；鞋履成对产品图；裙摆、面料和袜饰纹理等局部；配色色卡（4–6 个色块，带简洁颜色名或近似色值）。": "Right-side breakdown (must match the outfit worn on the left exactly): top front and back on an invisible mannequin with no body; close-ups of the collar, neck bow or scarf, cuffs, and similar details; skirt or lower-garment front and back (flat or on an invisible mannequin); tights or legwear display (a headless, torso-less leg section or a flat layout is fine); a standalone pair of shoes; close-ups of the hem, fabric, and legwear texture; and a color-palette strip of 4–6 swatches with concise color names or approximate color values.",
  "细节只放服装、鞋袜、合适的套装配饰、面料和色卡；不要人体比例线稿、身高尺、三围或测量标注，不要眼、耳、鼻、唇、皮肤、手部等人体细节特写，不要表情格或裸肤展示。": "Show only clothing, shoes, legwear, appropriate outfit accessories, fabric, and palette details. Do not include body-proportion line art, height rulers, body measurements, close-ups of eyes, ears, nose, lips, skin, hands, or any other body details, expression grids, or bare-skin displays.",
  "模块用简洁清晰的文字标签标出名称，例如“上装 正面”“上装 背面”“领口细节”“领结细节”“袖口细节”“裙装 正面”“裙装 背面”“袜饰纹理”“裙摆细节”“鞋履”“配色色卡”；使用当前语言，字号小而清晰，排布对齐。不要水印、logo、品牌、乱码或多余装饰文字。": "Label each module with short, clear text such as “Top front”, “Top back”, “Collar detail”, “Bow detail”, “Cuff detail”, “Skirt front”, “Skirt back”, “Legwear texture”, “Hem detail”, “Shoes”, and “Color palette”. Use the current language, keep the type small and clean, and align it neatly. No watermarks, logos, brand names, gibberish, or extra decorative text.",
  "套装自带的领巾、领结、腰带等配饰要保留并拆解；手机、包、杯子、工牌等不属于套装的物品不要出现。": "Keep neck scarves, bows, belts, and other accessories that belong to the outfit and include them in the breakdown. Do not show phones, bags, cups, ID badges, or other items that are not part of the outfit.",
  "所有角色均为成年人；不要裸露、性化或未成年人内容。": "All characters are adults; no nudity, sexualization, or content involving minors."
}

export function normalizePromptLanguage(value) {
  return value === 'en' ? 'en' : 'zh'
}

const ANALYSIS_EN_RULE = 'IMPORTANT: This is an English-language response. Write the summary and every text value in the JSON (name, nameEn, desc, prompt, tags, fields) in English. In particular, name and desc must be English, not Chinese. Keep user-provided proper nouns unchanged.'
const PROFILE_EN_RULE = 'IMPORTANT: This is an English-language response. Write occupation, hobbies, personality, and every other generated descriptive field in English. Keep the name culturally appropriate for the region; do not translate existing user input. Personality must be at most 60 English characters.'

export function localizePrompt(prompt, lang = 'zh', kind = 'general') {
  const language = normalizePromptLanguage(lang)
  if (language !== 'en') return String(prompt || '')
  let result = String(prompt || '')
  const entries = Object.entries(PROMPT_EN_TEXT).sort((a, b) => b[0].length - a[0].length)
  for (const [source, translated] of entries) {
    const sourceText = source.replace(/\\n/g, '\n')
    const translatedText = translated.replace(/\\n/g, '\n')
    if (result.includes(sourceText)) result = result.split(sourceText).join(translatedText)
  }
  if (kind === 'analysis') {
    result = result
      .replace('short Chinese name in name', 'short English name in name')
      .replace('polished Chinese description in desc', 'polished English description in desc')
    result += '\n\n' + ANALYSIS_EN_RULE
  } else if (kind === 'profile') {
    result = result.replace('Limit personality to 60 Chinese characters.', 'Limit personality to 60 English characters.')
    result += '\n\n' + PROFILE_EN_RULE
  }
  return result
}

function collagePrimaryRule(lang) {
  return normalizePromptLanguage(lang) === 'en'
    ? 'If a reference image is a multi-panel collage, treat the leftmost/first panel as the primary pose, camera-angle, and composition reference. Use the other panels only to cross-check the same character’s hairstyle, outfit, and shoe details; do not combine multiple poses.'
    : '如果参考图是多格拼图，以最左侧第一格作为姿势、机位和构图的主参考；其他格只用于交叉确认同一角色的发型、服装、鞋履细节，不要合并多个姿势。'
}

export function isSelfiePoseAsset(asset) {
  if (!asset || typeof asset !== 'object') return false
  const flag = String(asset?.fields?.selfie || '').trim().toLowerCase()
  if (['是', 'yes', 'true', '1', '自拍', 'selfie'].includes(flag)) return true
  if (['否', 'no', 'false', '0', '非自拍', 'not selfie', 'not a selfie', 'non-selfie'].includes(flag)) return false
  const haystack = [asset.name, asset.nameEn, asset.desc, asset.prompt, asset.fields?.pose, asset.fields?.camera]
    .filter(Boolean)
    .join(' ')
  return /(自拍|对镜|镜面|selfie|smartphone|phone|手机)/i.test(haystack)
}

export function blankProfile() {
  return Object.fromEntries(PROFILE_FIELDS.map((field) => [field.key, '']))
}

function fieldValue(template, label) {
  const match = new RegExp('^[ \\t]*' + label + '[ \\t]*[：:][ \\t]*(.*)$', 'm').exec(template || '')
  if (!match) return ''
  return match[1].trim().split(/[\n【]/)[0].trim()
}

// 旧版角色模板只用于把已有资料迁移成结构化字段。
export function profileFromTemplate(template) {
  const profile = blankProfile()
  if (typeof template !== 'string') return profile
  profile.name = fieldValue(template, '名字')
  profile.gender = fieldValue(template, '性别')
  profile.age = fieldValue(template, '年龄')
  profile.region = fieldValue(template, '地域')
  profile.height = fieldValue(template, '身高')
  profile.occupation = fieldValue(template, '职业')
  profile.hobbies = fieldValue(template, '爱好')
  profile.personality = fieldValue(template, '性格')
  return profile
}

function text(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function dash(value) {
  return text(value) || '—'
}

function castingParagraph(gender) {
  const value = text(gender).toLowerCase()
  if (/女|female|woman|^f$/.test(value)) {
    return '女性选角：以日系影视女主角的清透、柔美为默认审美，但参考图的脸型、眼型、肤色和发型优先，在参考图已有的轮廓内协调比例。正面让眉眼舒展，虹膜上下有自然眼睑包覆，唇线柔和；脸颊保留柔软体积，下颌转角往颏尖缓缓收拢。侧面让眉心至鼻梁的起伏细腻、鼻尖有清晰转折，唇峰与下巴衔接自然。'
  }
  if (/男|male|man|^m$/.test(value)) {
    return '男性选角：以参考图的骨相、五官比例和年龄感为准，保持眉骨、鼻梁、下颌线与颏部的清晰结构，正面、四分之三侧面和侧面都必须是同一张脸。皮肤保留真实毛孔与细微色差，不做塑料磨皮。侧面让眉心至鼻梁的起伏、鼻尖转折和下颌线清楚可读。'
  }
  return '选角：以参考图为唯一外貌依据，保持其脸型、五官比例、肤色、发型、体型和年龄感，不改变人物的性别特征；未指定的细节按参考图自然补足，不套用固定的性别审美模板。'
}

const CARD_BASE_OUTFIT = '素色运动内衣和平角运动短裤，赤足'

export const CARD_TEMPLATES = [
  { key: 'classic', label: '经典设定表', hint: '4:3 · 档案栏 + 三视图 + 细节' },
  { key: 'studio', label: '灰棚四格', hint: '3:2 · 大特写 + 三视图' },
  { key: 'lineup', label: '白底六格', hint: '16:9 · 三视图 + 三个头部角度' },
  { key: 'outfit', label: '套装参考', hint: '3:2 · 三视图 + 套装拆解 + 色卡' },
]

export function buildCardPrompt(profile = {}, notes = '', template = 'classic', lang = 'zh') {
  const selected = CARD_TEMPLATES.some((item) => item.key === template) ? template : 'classic'
  if (selected === 'studio') return buildStudioCardPrompt(profile, notes, lang)
  if (selected === 'lineup') return buildLineupCardPrompt(profile, notes, lang)
  if (selected === 'outfit') return buildOutfitCardPrompt(profile, notes, lang)
  const values = { ...blankProfile() }
  for (const field of PROFILE_FIELDS) {
    values[field.key] = text(profile?.[field.key])
  }
  const name = values.name || 'UNNAMED CHARACTER'
  const infoLines = PROFILE_FIELDS
    .filter((field) => values[field.key])
    .map((field) => field.label + '：' + values[field.key])

  const lines = [
    '创作一张横版 4:3 游戏初始角色卡，目标 4K。把一位原创成年角色拍成可供后续换装复用的选角档案。人物的脸、发型、肤色、体型和年龄感以附件中的同一角色多张参考图为准；下面的文字资料只用来补足参考图没有说明的部分。',
    '',
    infoLines.length
      ? '角色资料（设定依据，卡面只取年龄、地域、身高、职业和爱好）：\n' + infoLines.join('\n')
      : '角色资料：未提供，按参考图补足。',
    '',
    '参考图规则：附件是同一角色的多张参考图，可能包含不同角度、光线、半身或全身。综合所有图确认同一张脸、同一骨相、同一肤色、同一发型与发色、同一身高和体型；如果图之间有差异，以最清晰、最一致的特征为准，不要当成多个人，也不要平均成陌生人。所有视图都必须是同一个人，不换脸、不换族裔、不出现第二个人。参考图的背景、姿势、服装、文字和排版不复制；卡内统一穿' + CARD_BASE_OUTFIT + '。痣、疤痕、耳饰、发缝等标志性细节保持在人物自身的同一侧。',
    '',
    castingParagraph(values.gender),
    '妆发与神情：依参考图造型，不改变发际线、发量和发色。缺省时保持干净素妆，不额外添加参考图没有的浓妆或饰品；眉色接近发色而略浅，睫毛在眼尾细细散开，眼线藏在睫毛根部，低饱和玫瑰唇保留自然唇纹。鬓发勾出面颊弧度，两眼清晰可见。目光安静专注，嘴唇自然放松，表情以角色性格为准。柔光均匀照亮眼周，留下鼻翼与下唇的细薄阴影，让五官本身读得清楚。',
    '造型：全卡同一套无标识、哑光、不透的素色运动内衣和平角运动短裤，赤足。款色依参考图配色，缺省用石墨灰。发缝、发长、身体比例、衣物下缘及腰线高度在每幅都可对照。所有角色均为成年人，画面不出现裸露、性化或色情内容；运动内衣按中性的服装设计图处理。',
    '',
    '严格执行固定的横版4:3角色设定表。按全页高度分配：页眉8%、主体88%、页脚4%。主体三栏宽23%、30%、47%。暖白纸底、墨黑衬线字、极细暖灰分隔线，紧凑窄栏沟。中右栏模块用细圆角边框，左上角嵌浅米色英文标签。',
    '页眉左上 SLEEPYZONE / CHARACTER STUDIO；中间上行大号角色名「' + name + '」，下行小号疏排 INITIAL CHARACTER CARD；右侧以细竖线隔开，两行档案文字，上行 AGE、REGION、HEIGHT，下行 OCCUPATION、INTERESTS，依次取年龄 ' + dash(values.age) + '、地域 ' + dash(values.region) + '、身高 ' + dash(values.height) + '、职业 ' + dash(values.occupation) + '、爱好 ' + dash(values.hobbies) + '；缺项用短横，过长时用简短关键词。页眉下方通栏细线。',
    '左栏贯穿主体全高：同一角色正面全身自然A姿，双臂稍离身，赤足双脚落地，完整发顶与足底。左缘竖直身高尺、虚线刻度和头身比；尺寸依角色设定。',
    '中栏上下两块各约一半。上块 FULL BODY VIEWS，正面、左侧面、背面三个全身，由左至右等高并列。下块 BODY PROPORTIONS，中央是同套运动装的正面及侧面浅色人体比例线稿，两侧用细引线标身高、肩、胸、腰、胯和腿长。有数字的身体数据须标明“原创设定值”，无资料的部位只标名称。',
    '右栏从上到下严格三块，高度约31%、47%、22%。HEAD VIEWS 一行三幅等大头肩照：正面、四分之三侧面、严格侧面，后两幅均面朝画面左。DETAILS 共三行，首行三幅：眼部、颈肩锁骨、运动内衣正面；次行三幅：上衣侧缝、腰线与裤腰、短裤后侧剪裁；末行四幅：手、双脚、脚后跟、肤纹。窄白缝分隔，细节为中性设定资料。',
    'EXPRESSIONS (6) 横排六幅等宽脸部照片，相同机位、相同裁幅，下方依次印：平静、好奇、紧张、惊讶、坚定、放松。页脚顶边细线，左 SAME PERSON，中 SAME BODY，右 INITIAL CHARACTER CARD。所有视图服装、发型、骨相、身材与肤色统一。',
    '照明：大型柔光箱靠近镜头轴线、略偏左上，脸下方白板补亮眼窝与下颌；双眼有明亮高光，颧面柔亮，远侧脸颊留浅影，深色头发边缘与背景分明。中长焦透视，背景与肤色分离，织物保留细针纹。所有视图白平衡统一。',
    '卡面不出现水印、logo、签名或与设定无关的装饰文字；没有资料的数值不要编造。',
  ]

  if (text(notes)) {
    lines.push('', '【补充生图要求】', '在固定版式内执行以下要求，要求本身不印在卡面。', text(notes))
  }

  return localizePrompt(lines.join('\n'), lang)
}

function buildCardProfileContext(profile) {
  const values = { ...blankProfile() }
  for (const field of PROFILE_FIELDS) values[field.key] = text(profile?.[field.key])
  const infoLines = PROFILE_FIELDS
    .filter((field) => values[field.key])
    .map((field) => field.label + '：' + values[field.key])
  return { values, infoLines }
}

function buildStudioCardPrompt(profile, notes, lang = 'zh') {
  const { values, infoLines } = buildCardProfileContext(profile)
  const lines = [
    '创作一张横版 3:2 的成年角色参考图，不是游戏卡面；画面不出现任何文字、标题、页眉、页脚、身高尺或边框。',
    '浅灰无缝摄影棚背景，柔和均匀的棚拍光；四个竖幅画面并排，左侧一个加宽，右侧三个等宽，幅与幅之间留极细的浅灰缝，不要黑色分割线。',
    '参考图规则：附件是同一角色的多张参考图，可能包含不同角度、光线、半身或全身。综合所有图确认同一张脸、同一骨相、同一肤色、同一发型与发色、同一身高和体型；如果图之间有差异，以最清晰、最一致的特征为准，不要当成多个人，也不要平均成陌生人。所有视图都必须是同一个人，不换脸、不换族裔、不出现第二个人。参考图的背景、姿势、服装、文字和排版不复制。',
    infoLines.length
      ? '角色资料（只作为设定依据，不印在画面）：\n' + infoLines.join('\n')
      : '角色资料：未提供，按参考图补足。',
    castingParagraph(values.gender),
    '造型：经典设定表、灰棚四格和白底六格统一使用经典角色卡服装——' + CARD_BASE_OUTFIT + '；不穿睡袍、蕾丝、背心或其他外衣；首饰只保留参考图已有的耳饰和项链，不新增品牌。保持成年、非裸露、非性化。',
    '妆发：依参考图，保持发际线、发量、发色和发型；干净自然妆，眉眼清晰，皮肤保留真实纹理；不要新增参考图没有的浓妆或饰品。',
    '四个竖幅从左到右：',
    '1) 大特写：占左侧加宽竖幅，头部到胸口，正面看镜头，完整发际线、五官、颈肩和锁骨；柔和眼神光，同一张脸。',
    '2) 正面全身：完整发顶到足底，双脚落地，双臂自然下垂或微离身，站姿平静；人物居中。',
    '3) 侧面全身：身体侧向画面左，脸可微转向镜头或保持侧看；完整全身，与正面同一人。',
    '4) 背面全身：完整后脑、背部、腿和足底；不要转身看镜头。',
    '各幅人物比例一致，四格高度对齐；背景连续浅灰；不要文字、水印、logo、品牌标志、签名、边框、标题或装饰。',
    '不要出现第二个人、重复人物、错误手指或多余肢体。',
  ]
  if (text(notes)) lines.push('', '【补充生图要求】', '在固定模板内执行以下要求，要求本身不印在画面。', text(notes))
  return localizePrompt(lines.join('\n'), lang)
}

function buildLineupCardPrompt(profile, notes, lang = 'zh') {
  const { values, infoLines } = buildCardProfileContext(profile)
  const lines = [
    '创作一张横版 16:9 的成年角色参考图，不是游戏卡面；画面不出现任何文字、标题、页眉、页脚、身高尺或边框。',
    '纯白无缝摄影棚背景，明亮均匀的棚拍光；六个竖幅画面等距排列，左侧三格全身，右侧三格头部和肩部；幅与幅之间留细窄白缝，不要黑色边框。',
    '参考图规则：附件是同一角色的多张参考图，可能包含不同角度、光线、半身或全身。综合所有图确认同一张脸、同一骨相、同一肤色、同一发型与发色、同一身高和体型；如果图之间有差异，以最清晰、最一致的特征为准，不要当成多个人，也不要平均成陌生人。所有视图都必须是同一个人，不换脸、不换族裔、不出现第二个人。参考图的背景、姿势、服装、文字和排版不复制。',
    infoLines.length
      ? '角色资料（只作为设定依据，不印在画面）：\n' + infoLines.join('\n')
      : '角色资料：未提供，按参考图补足。',
    castingParagraph(values.gender),
    '造型：经典设定表、灰棚四格和白底六格统一使用经典角色卡服装——' + CARD_BASE_OUTFIT + '；不穿背心、外衣、泳装或额外饰品；首饰只保留参考图已有的耳饰和项链。保持成年、非裸露、非性化。',
    '妆发：依参考图，保持发际线、发量、发色和发型；干净自然妆，眉眼清晰，皮肤保留真实纹理；不要新增参考图没有的浓妆或饰品。',
    '六个竖幅从左到右：',
    '1) 正面全身：完整发顶到足底，双脚落地，双臂自然下垂或微离身。',
    '2) 侧面全身：身体朝画面左，完整全身，与正面同一人。',
    '3) 背面全身：完整后脑、背部、腿和足底；不要转身看镜头。',
    '4) 正面头部和肩部特写：完整发际线、五官、颈肩和锁骨，正面看镜头。',
    '5) 四分之三侧面头部和肩部特写：同一张脸，清楚展示鼻梁、颧骨和下颌线。',
    '6) 背面头部、后脑和肩部：完整后脑、发缝和发尾，不要转身看镜头。',
    '左三格等宽等高；右三格略宽、等高；所有画面同一个人、同一服装、同一发型、同一肤色；不要文字、水印、logo、品牌标志、签名、边框、标题或装饰。',
    '不要出现第二个人、重复人物、错误手指或多余肢体。',
  ]
  if (text(notes)) lines.push('', '【补充生图要求】', '在固定模板内执行以下要求，要求本身不印在画面。', text(notes))
  return localizePrompt(lines.join('\n'), lang)
}

function buildOutfitCardPrompt(profile, notes, lang = 'zh') {
  const { values, infoLines } = buildCardProfileContext(profile)
  const lines = [
    '创作一张横版 3:2 的成年角色套装参考图，目标 4K；不是游戏卡面，也不是以人体细节为主的设定表。重点是完整套装。',
    '浅灰或暖白无缝摄影棚背景，柔和均匀的棚拍光，干净的服装目录 / 画册质感。',
    '版式：左侧约一半放同一角色的正面、侧面、背面三张完整全身站姿，完整呈现从头顶到鞋底的套装、袜饰与鞋履；右侧约一半放同一套装的拆解、局部细节与色卡，排成整齐的模块网格。',
    '套装来源：沿用参考图中最清晰、最完整的一套穿搭——同一件上装、领口配饰、裙装/下装、袜饰、鞋履和套装自带的配饰。参考图有多套服装时选最完整的一套。不要换回素色运动内衣和平角短裤；不要补造参考图没有的单品、品牌、图案或材质。',
    '参考图规则：附件是同一角色的多张参考图或一张拼图；综合确认同一张脸、同一骨相、同一肤色、同一发型与发色、同一身高和体型。以最清晰、最一致的特征为准，不是多个人，也不平均成陌生人；不换脸、不换族裔、不出现第二个人。不要复制参考图的背景、姿势、文字和排版；套装按照上面的套装来源规则沿用。痣、疤痕、耳饰、发缝等细节保持在人物自身的同一侧。',
    infoLines.length
      ? '角色资料（只作为设定依据，不印在画面）：\n' + infoLines.join('\n')
      : '角色资料：未提供，按参考图补足。',
    castingParagraph(values.gender),
    '妆发：依参考图，保持发际线、发量、发色和发型；干净自然妆，眉眼清晰，皮肤保留真实纹理；不要新增参考图没有的浓妆或饰品。',
    '左侧三张图必须是同一个人的正面、侧面、背面完整全身；服装、发型、肤色和体型一致，三张图等高。',
    '右侧拆解模块（必须与左侧穿着完全一致）：上装正面与背面（隐形人台，无人体）；领口、领结或领巾、袖口等局部特写；裙装或下装正面与背面（平铺或隐形人台）；连裤袜或袜饰展示（可用无头、无上半身的腿部截段，或平铺）；鞋履成对产品图；裙摆、面料和袜饰纹理等局部；配色色卡（4–6 个色块，带简洁颜色名或近似色值）。',
    '细节只放服装、鞋袜、合适的套装配饰、面料和色卡；不要人体比例线稿、身高尺、三围或测量标注，不要眼、耳、鼻、唇、皮肤、手部等人体细节特写，不要表情格或裸肤展示。',
    '模块用简洁清晰的文字标签标出名称，例如“上装 正面”“上装 背面”“领口细节”“领结细节”“袖口细节”“裙装 正面”“裙装 背面”“袜饰纹理”“裙摆细节”“鞋履”“配色色卡”；使用当前语言，字号小而清晰，排布对齐。不要水印、logo、品牌、乱码或多余装饰文字。',
    '套装自带的领巾、领结、腰带等配饰要保留并拆解；手机、包、杯子、工牌等不属于套装的物品不要出现。',
    '不要出现第二个人、重复人物、错误手指或多余肢体。',
    '所有角色均为成年人；不要裸露、性化或未成年人内容。',
  ]
  if (text(notes)) lines.push('', '【补充生图要求】', '在固定模板内执行以下要求，要求本身不印在画面。', text(notes))
  return localizePrompt(lines.join('\n'), lang)
}

// 发送给 Codex CLI 的外层指令。
export function buildCodexImagePrompt(prompt) {
  return [
    'You are an image generation worker.',
    'Use the image generation tool exactly once to produce one image.',
    'Do not use shell commands, file editing, browser tools, or any other tool.',
    'Do not ask questions. Do not explain.',
    'After generating the image, reply with only the absolute path of the generated image.',
    'The attached images are multiple references of the same character. Preserve the same person: face, bone structure, hair, skin tone, body shape and proportions. Use all images to confirm identity; do not treat them as different people. Do not copy their backgrounds, poses, clothing, text, or layouts.',
    '',
    'Image prompt:',
    prompt,
  ].join('\n')
}

// ---------------------------------------------------------------------------
// 素材库：发型 / 服装 / 姿势
// ---------------------------------------------------------------------------

export const ASSET_TYPES = [
  { key: 'hair', label: '发型', hint: '长度、分缝、刘海、发色、质感与造型' },
  { key: 'outfit', label: '服装', hint: '廓形、单品、层次、面料、细节与配色' },
  { key: 'shoe', label: '鞋履', hint: '鞋型、鞋头、鞋跟、材质、颜色与细节' },
  { key: 'pose', label: '姿势', hint: '姿势、机位、构图与情绪' },
]

export const ASSET_FIELD_DEFS = {
  hair: [
    { key: 'length', label: '长度' },
    { key: 'bangs', label: '刘海' },
    { key: 'texture', label: '质感' },
    { key: 'color', label: '发色' },
    { key: 'styling', label: '造型' },
  ],
  outfit: [
    { key: 'silhouette', label: '廓形' },
    { key: 'pieces', label: '单品', multi: true },
    { key: 'layers', label: '层次', multi: true },
    { key: 'fabrics', label: '面料', multi: true },
    { key: 'details', label: '细节', multi: true },
    { key: 'palette', label: '配色', multi: true },
  ],
  shoe: [
    { key: 'style', label: '鞋型' },
    { key: 'toe', label: '鞋头' },
    { key: 'heel', label: '鞋跟' },
    { key: 'material', label: '材质' },
    { key: 'color', label: '颜色' },
    { key: 'details', label: '细节', multi: true },
  ],
  pose: [
    { key: 'pose', label: '姿势' },
    { key: 'camera', label: '机位' },
    { key: 'framing', label: '构图' },
    { key: 'mood', label: '情绪' },
    { key: 'selfie', label: '自拍' },
  ],
}

export function buildAssetAnalysisPrompt(lang = 'zh') {
  return localizePrompt([
    '分析附件里的成年人物参考图（可能是同一角色的多张图），提取发型、服装、鞋履、姿势四类素材，供角色设计库复用。',
    '忽略图上的身高尺、文字、边框、水印和其他排版，只看人物本身；如果有多人，只分析画面主体那一个人。',
    '只描述画面里能确认的内容，不编造品牌、材质、版型或看不见的细节；不要复制品牌标志、文字或徽章。',
    '忽略人物身上的工牌、挂绳、工作牌、平板、书、杯子、包和与造型无关的手持道具；不要把它们写进发型、服装、鞋履或姿势字段，也不要把它们当作服装的一部分。自拍/对镜自拍是例外：保留手机作为姿势的一部分，在 pose 字段描述持机手、手机位置和自拍姿态，selfie 字段填“是”；其他类型仍不要写入手机。不要描述手机品牌、型号或屏幕内容。',
    '服装和鞋履在参考图里通常是一体的：服装的 desc、prompt 和 fields 可以描述整套造型里的鞋履，因为服装素材图会和鞋一起展示；鞋履另外单独提取一份，用于角色图里替换。',
    '鞋履这一类只描述鞋子本身（鞋型、鞋头、鞋跟、材质、颜色、结构、细节、袜饰）；如果参考图没有露出鞋子，鞋履写“未露出鞋履”，不要编造具体款式。',
    '第一张附件是主参考：姿势、机位和构图以第一张为准；其他附件只用于交叉确认同一角色的脸、发型、服装和鞋履细节，不要用其他图替换主参考的姿势。',
    '姿势一般只描述身体姿态，不描述手里拿着什么；自拍/对镜自拍例外：描述持机手、手机位置及手机对脸/视线的遮挡，不写手机品牌、型号或屏幕内容。',
    'pose.fields 必须包含 selfie：主参考是自拍/对镜自拍（手机在手中、手机入镜或明显由自己持机拍摄）时填“是”；否则填“否”。selfie 只属于 pose 类型。',
    '参考图可能是角色卡或拼图；只提取其中一套最完整的发型、服装、鞋履和姿势。',
    '每类给出：中文短名 name、英文短名 nameEn、整理后的中文描述 desc、可直接复用的英文 prompt 片段、标签 tags，以及 fields 里的结构化字段。',
    '英文 prompt 用逗号分隔的短语，只描述该类；发型、服装和鞋履不要带入人物身份、背景和画质词；姿势可以保留机位词。',
    '内容保持中性、非性化；不描述裸露、性行为或未成年人的身体。',
    collagePrimaryRule(lang),
  ].join('\n'), lang, 'analysis')
}

function fieldLine(def, value) {
  const display = Array.isArray(value)
    ? value.map((item) => String(item || '').trim()).filter(Boolean).join('、')
    : String(value || '').trim()
  return display ? def.label + '：' + display : ''
}

export function buildAssetImagePrompt(type, asset, lang = 'zh') {
  return localizePrompt(buildAssetImagePromptRaw(type, asset, lang), lang)
}

function buildAssetImagePromptRaw(type, asset, lang = 'zh') {
  const defs = ASSET_FIELD_DEFS[type] || []
  const lines = defs.map((def) => fieldLine(def, asset?.fields?.[def.key])).filter(Boolean)
  const tailLabel = ({ hair: '发型资料：', outfit: '服装资料：', shoe: '鞋履资料：', pose: '姿势资料：' })[type] || '素材资料：'
  const tail = [
    tailLabel + (asset?.desc || ''),
    '英文 prompt：' + (asset?.prompt || ''),
    ...lines,
  ].filter((line) => !line.endsWith('：'))
  const finalCheck = '最终检查：不出现工牌、挂绳、工作牌、平板、书、手机、杯子、包或任何手持道具；即使参考图或资料提到，也不要画出来。'
  const selfieFinalCheck = '最终检查：除自拍姿势所需的手机模型外，不出现工牌、挂绳、工作牌、平板、书、杯子、包或任何其他手持道具；即使参考图或资料提到，也不要画出来。'

  if (type === 'hair') {
    return [
      '生成一张 3:4 竖版、暖白背景的发型素材库展示图。',
      '综合附件中同一角色的多张参考图，把其中的发型复刻到一具光滑、无五官的米白色人台头和肩颈上。',
      '四分之三正面视角，完整展示长度、分缝、刘海、层次、发色和发质。',
      '只参考发型；不同参考图之间的差异以最清晰、最一致的发型为准；不要复制参考图的人物脸、皮肤、服装、姿势、背景、文字、排版、身高尺或边框。',
      '人台没有眼睛、鼻子、嘴、皮肤纹理，也没有身体；不要出现真人。',
      '人台没有手，不要出现工牌、挂绳、工作牌、平板、书、手机、杯子、包或任何手持道具。',
      '暖白无缝背景，柔和均匀的棚拍光，头发结构和发丝清晰，主体居中。',
      '不要文字、水印、logo、品牌标志、签名或额外道具。',
      ...tail,
      finalCheck,
    ].join('\n')
  }

  if (type === 'outfit') {
    return [
      '生成一张 3:4 竖版、暖白背景的服装素材库展示图。',
      '综合附件中同一角色的多张参考图，把其中的整套服装穿在隐形人台（ghost mannequin）上，正面全身，完整呈现廓形、层次、面料、配色、结构和细节。',
      '如果资料包含鞋履或属于服装的配饰（腰带、饰物），一起展示；没有资料的部位不要添加。',
      '只展示服装、鞋履和属于服装的配饰；不要出现工牌、挂绳、工作牌、平板、书、手机、杯子、包或任何手持道具。',
      '只参考服装；不同参考图之间的差异以最清晰、最完整的一套为准；不要复制参考图的人物脸、皮肤、头发、姿势、背景、文字、排版、身高尺或边框。',
      '不出现人体、脸、头发或皮肤；服装保持自然穿着形态。',
      '暖白无缝背景，柔和均匀的棚拍光，结构和材质清晰，主体居中。',
      '不要文字、水印、logo、品牌标志、签名或额外道具。',
      ...tail,
      finalCheck,
    ].join('\n')
  }

  if (type === 'shoe') {
    return [
      '生成一张 3:4 竖版、暖白背景的鞋履素材库展示图。',
      '综合附件中同一角色的多张参考图，把其中的鞋子复刻成一对独立的鞋履产品图：两只鞋并排或前后错落，四分之三侧面或侧面，完整展示鞋型、鞋头、鞋跟、鞋口、内里、材质、颜色、结构和细节。',
      '如果参考图是靴子，保留靴筒高度和靴型；如果是运动鞋，保留鞋底、鞋带和鞋面结构；如果是高跟鞋，保留跟型和鞋头。',
      '只展示鞋子本身；不要出现真人的腿、脚、皮肤、袜子、服装、人物、头发、脸、姿势、背景、文字、排版、身高尺或边框。',
      '鞋内保持干净，不要出现脚趾或身体；不要添加参考图没有的装饰、logo 或品牌标志。',
      '暖白无缝背景，柔和均匀的棚拍光，材质和结构清晰，主体居中。',
      '不要文字、水印、logo、品牌标志、签名或额外道具。',
      ...tail,
      finalCheck,
    ].join('\n')
  }

  const selfie = isSelfiePoseAsset(asset)
  return [
    '生成一张 3:4 竖版、暖白背景的姿势素材库展示图。',
    '以附件第一张（主参考）的姿势、机位和构图为唯一姿势依据；其他参考图只用于确认同一个人。用一具中性、哑光灰、无五官的关节人偶复刻主参考的姿势，全身入画。',
    '清楚展示重心、四肢角度、手部位置、身体朝向和镜头视角；按资料的机位和构图。',
    '人偶没有头发、脸、服装身份或皮肤；不强调性别和解剖细节，肩、胸、腰、胯保持简洁平滑。',
    ...(selfie ? [
      '自拍姿势：保留一部中性、无品牌、无文字、无屏幕内容的手机模型；持机手、手机位置、遮挡关系和姿态以主参考为准。手机是姿势道具，不描述或绘制手机品牌、型号和屏幕内容。',
      '除自拍姿势所需的手机模型外，人偶手里不要拿任何其他东西；不出现工牌、挂绳、工作牌、平板、书、杯子、包或任何其他道具。',
    ] : [
      '人偶手里不要拿任何东西；不出现工牌、挂绳、工作牌、平板、书、手机、杯子、包或任何道具。',
    ]),
    '只参考姿势；不同参考图之间的差异以最清晰、最完整的一张为准；不要复制参考图的人物、服装、背景、文字、排版、身高尺或边框。',
    collagePrimaryRule(lang),
    '暖白无缝背景，柔和均匀的棚拍光，轮廓清晰，主体居中。',
    '不要文字、水印、logo、品牌标志、签名或额外道具。',
    ...tail,
    selfie ? selfieFinalCheck : finalCheck,
  ].join('\n')
}

export function buildAssetCodexInstruction(type, prompt, options = {}) {
  const label = ({ hair: 'hairstyle', outfit: 'outfit', shoe: 'footwear', pose: 'pose' })[type] || 'asset'
  const keepPhone = type === 'pose' && Boolean(options?.keepPhone)
  return [
    'You are an image generation worker.',
    'Use the image generation tool exactly once to produce one image.',
    'Do not use shell commands, file editing, browser tools, or any other tool.',
    'Do not ask questions. Do not explain.',
    'After generating the image, reply with only the absolute path of the generated image.',
    'The attached images are references for the ' + label + ', all of the same character. Use them only for the ' + label + '; do not preserve the person, face, skin, background, text, or layout. Do not copy any logo, brand mark, or watermark.',
    label === 'pose' ? 'For pose assets, the first attached image is the pose reference; use the others only to confirm the same person.' : 'Use all attached images to confirm the same character and the requested details.',
    keepPhone
      ? 'Do not include badges, lanyards, work passes, tablets, books, bags, cups, or any hand-held props except the single neutral, unbranded phone explicitly requested for the selfie pose. Do not copy objects the reference person is holding or wearing for work.'
      : 'Do not include badges, lanyards, work passes, tablets, books, phones, bags, cups, or any hand-held props. Do not copy objects the reference person is holding or wearing for work.',
    '',
    'Image prompt:',
    prompt,
  ].join('\n')
}

// ---------------------------------------------------------------------------
// 角色创建：参考图生成 + 基本信息补全
// ---------------------------------------------------------------------------

export function buildReferencePrompt(userPrompt, lang = 'zh') {
  const brief = text(userPrompt)
  return localizePrompt([
    '生成一张用于角色卡的身份参考图，3:4 竖版，目标 1086×1448 或更高。',
    '画面只有一位原创成年角色；正面全身，自然站姿，双臂自然下垂，双脚落地；脸、发型和体型清晰。',
    '简洁的浅灰或米白无缝背景，柔和均匀的棚拍光，真实摄影质感；服装简洁、非暴露、非性化。',
    '不要文字、水印、logo、边框、拼图、多视图、角色卡排版或夸张姿势；不要出现第二个人。',
    brief ? '角色设定：' + brief : '未指定设定时，默认为成年东亚角色，安静的日常气质。',
    '所有角色均为成年人；不要生成未成年人、裸露或性化内容。',
  ].join('\n'), lang)
}

export function buildReferenceCodexInstruction(prompt) {
  return [
    'You are an image generation worker.',
    'Use the image generation tool exactly once to produce one image.',
    'Do not use shell commands, file editing, browser tools, or any other tool.',
    'Do not ask questions. Do not explain.',
    'After generating the image, reply with only the absolute path of the generated image.',
    'No reference image is attached. Generate the character reference image from the prompt only.',
    '',
    'Image prompt:',
    prompt,
  ].join('\n')
}

export function buildProfileCompletePrompt(profile = {}, referencePrompt = '', options = {}) {
  const lang = options?.lang
  const lines = PROFILE_FIELDS.map((field) => {
    const value = text(profile?.[field.key])
    return field.label + '：' + (value || '（未填写）')
  })
  const brief = text(referencePrompt)
  const seed = text(options?.seed)
  const existingNames = Array.isArray(options?.existingNames)
    ? options.existingNames.map((name) => text(name)).filter(Boolean)
    : []
  const retryNote = text(options?.retryNote)
  return localizePrompt([
    '你是角色设定助手。根据下面已经填写的信息，补全其余字段，输出 JSON。',
    brief
      ? '第一步的参考图提示词（背景知识，用来保持角色设定一致）：\n' + brief
      : '第一步没有参考图提示词。',
    '如果本次附带了多张参考图，它们属于同一角色；只用来判断性别、年龄感、气质和造型线索；不要识别或复述真实人物身份，也不要照抄图上的文字。',
    '规则：',
    '- 不要修改已有非空字段；只补空字段。',
    '- name 必须与 region 的文化背景匹配：region 是日本 → 日式姓名（汉字或假名）；成都/中国 → 中文姓名；巴黎/法国 → 法文名；纽约/美国 → 英文名；地域不明确时，用与已有线索一致的姓名。',
    '- 命名要有变化：不要反复使用同一地区最常见的姓名或同一套姓氏+名字组合；每次生成都应换一个不同的名字。',
    '- age 必须是成年人（18–60 岁），写成数字或“24 岁”。',
    '- gender 与姓名、已有描述一致；没有线索时用“女”。',
    '- height 与性别、年龄、地区协调，写成“168 cm”这样的形式。',
    '- occupation、hobbies、personality 具体、简洁，与整体设定一致；personality 控制在 60 字以内。',
    '- 所有字段都要有值；输出 JSON，不要解释，不要 markdown 代码块。',
    seed ? '本次命名种子：' + seed + '（只用于打散命名，不要输出种子）' : '',
    existingNames.length ? '已有角色姓名（name 不能与这些重复）：' + existingNames.slice(0, 30).join('、') : '',
    retryNote ? '上一轮结果：' + retryNote : '',
    '',
    '已有信息：',
    ...lines,
  ].join('\n'), lang, 'profile')
}

// ---------------------------------------------------------------------------
// 角色图：角色参考 + 素材组合 + 其他信息
// ---------------------------------------------------------------------------

export function buildRenderPrompt({ hasReference = false, hasAssetReferences = false, character = null, assets = {}, notes = '', lang = 'zh' } = {}) {
  const lines = [
    '生成一张新的角色图，不是角色卡。不要卡面排版、九宫格、多视图、文字标签、身高尺或边框。',
    '3:4 竖版，目标 4K；单人，全身或七分身，主体清晰。',
  ]
  if (hasReference) {
    lines.push('附件第一张是角色身份参考（角色卡或用户上传的图）：保持同一张脸、同一骨相、同一肤色、同一身高和体型；可以沿用参考图的基础发型。不要复制参考图的排版、文字、背景、服装或多视图。')
    if (hasAssetReferences) lines.push('附件后面的图是本次选中的素材参考（发型 / 服装 / 鞋履 / 姿势）：只提取对应素材的轮廓、结构、颜色、材质和设计细节，用来忠实还原素材；不要复制素材图里的人台、人物、脸、背景、文字、姿势或排版，也不要把素材图当成第二个角色。身份和脸始终以第一张身份参考为准。')
  } else if (hasAssetReferences) {
    lines.push('没有角色身份参考；附件是本次选中的素材参考（发型 / 服装 / 鞋履 / 姿势）：只提取对应素材的轮廓、结构、颜色、材质和设计细节，用来忠实还原素材；不要复制素材图里的人台、人物、脸、背景、文字、姿势或排版，也不要把素材图当成角色身份。角色的脸、肤色、身高和体型按下面的文字资料统一。')
  } else {
    lines.push('没有身份参考：根据下面的素材和文字，生成一位原创成年角色；自行统一脸、发型、肤色、身高和体型。')
  }
  lines.push('所有角色均为成年人；服装完整、非暴露、非性化；不要内衣、泳装、裸露或性化姿势。')
  if (character) {
    const profile = [character.name, character.age, character.region, character.height, character.occupation, character.personality]
      .map((value) => text(value))
      .filter(Boolean)
    if (profile.length) lines.push('角色资料：' + profile.join('；'))
  }
  if (assets.hair) lines.push('发型：' + [assets.hair.desc, assets.hair.prompt].filter(Boolean).join('；'))
  if (assets.outfit) lines.push('服装（含鞋履）：' + [assets.outfit.desc, assets.outfit.prompt].filter(Boolean).join('；'))
  else lines.push('服装：如果没有指定服装，给角色穿一套简洁、日常、非暴露的服装（例如米色针织衫、长裤和便鞋），不要保持运动内衣。')
  if (assets.shoe) lines.push('鞋履替换：用这双鞋替换服装自带的鞋——' + [assets.shoe.desc, assets.shoe.prompt].filter(Boolean).join('；') + '；服装本身保持不变，不要改变服装的款式、颜色和细节。')
  else lines.push('鞋履：如果服装资料自带鞋履，保留它；如果没有服装或鞋履资料，搭配与服装协调的简洁日常鞋；不要赤足，不要只画袜子。')
  if (assets.pose) lines.push('姿势与机位：' + [assets.pose.desc, assets.pose.prompt].filter(Boolean).join('；'))
  else lines.push('姿势与机位：自然站姿或放松的三分之四站姿，全身或七分身可见。')
  if (assets.pose && isSelfiePoseAsset(assets.pose)) lines.push('自拍姿势：保留姿势素材中的手机（中性、无品牌、无文字、无屏幕内容）和持机手；手机是姿势的一部分，不得添加其他手持道具。')
  if (text(notes)) lines.push('其他信息：' + text(notes))
  lines.push('场景与光线：默认简洁自然环境、柔和自然光、真实摄影质感；其他信息指定场景或风格时以其为准。')
  lines.push('不要文字、水印、logo、品牌标志、签名、第二个人、重复人物、错误手指或多余肢体。')
  return localizePrompt(lines.join('\n'), lang)
}

export function buildRenderCodexInstruction(prompt, options = {}) {
  const hasReference = Boolean(options?.hasReference)
  const assetTypes = Array.isArray(options?.assetTypes)
    ? options.assetTypes.filter((type) => ['hair', 'outfit', 'shoe', 'pose'].includes(type))
    : []
  const lines = [
    'You are an image generation worker.',
    'Use the image generation tool exactly once to produce one image.',
    'Do not use shell commands, file editing, browser tools, or any other tool.',
    'Do not ask questions. Do not explain.',
    'After generating the image, reply with only the absolute path of the generated image.',
  ]
  if (hasReference) {
    lines.push('The first attached image is the character identity reference. Preserve the same person: face, bone structure, hair base, skin tone, body shape, and proportions. Do not copy its layout, text, background, clothing, or multiple views.')
  }
  if (assetTypes.length) {
    lines.push('The ' + (hasReference ? 'following' : 'attached') + ' image(s) are selected asset references for: ' + assetTypes.join(', ') + '. Use each asset image only for that asset: silhouette, structure, colors, materials, and design details. Do not copy the mannequin, person, face, background, text, pose, or layout from an asset reference; do not treat any asset reference as a character identity or an additional person.')
  }
  if (!hasReference && !assetTypes.length) {
    lines.push('No reference image is attached. Create an original adult character and unify face, hair, skin tone, height, and body shape from the prompt.')
  }
  lines.push(
    'The character must be an adult, fully clothed, and non-sexualized.',
    '',
    'Image prompt:',
    prompt,
  )
  return lines.join('\n')
}
