import { Product, BlogPost, DiscountCode } from './types';

export const CONTACT_WHATSAPP = '966580154064';
export const ADMIN_PASSWORD = '01146554181';

export const INITIAL_PRODUCTS: Product[] = [
    // ==========================================
    // 1. قسم الرشاقة والتنحيف (Slimming & Lifestyle)
    // ==========================================
    { "id": "garcinia_tea", "name": "شاي الجارسينيو", "description": "شاي طبيعي فعال لحرق الدهون وسد الشهية.", "imageUrl": "https://image2url.com/r2/default/images/1768851276256-03179e18-bb2e-4e3d-9a25-6482ff0bef6f.jpg", "price": 330, "category": "slimming", "stock": 50 },
    { "id": "wheat_mix", "name": "ميكس حبوب القمح", "description": "خليط صحي غني بالألياف لتحسين الهضم.", "imageUrl": "https://image2url.com/r2/default/images/1768851394636-e9964b52-9336-4713-9330-4b1e450c0b29.jpg", "price": 111, "category": "slimming", "stock": 30 },
    { "id": "ideal_pineapple", "name": "ايديال اناناس", "description": "مكمل طبيعي بنكهة الأناناس لدعم الرشاقة.", "imageUrl": "https://image2url.com/r2/default/images/1768851474617-1095aeb9-d810-4f46-97ae-554afafa360b.jpg", "price": 250, "category": "slimming", "stock": 25 },
    { "id": "berva_tea_v2", "name": "شاي البيرفا", "description": "شاي ديتوكس متميز لتنقية الجسم ودعم الرشاقة.", "imageUrl": "https://image2url.com/r2/default/images/1768851500219-360c815f-d7ba-41c2-88d6-86102f2906df.jpg", "price": 200, "category": "slimming", "stock": 40 },
    { "id": "golden_coffee", "name": "قهوه جولدن", "description": "قهوة فاخرة لدعم معدلات الحرق.", "imageUrl": "https://image2url.com/r2/default/images/1768851530346-e8878be0-22b6-40f2-b227-d6b98e27e972.jpg", "price": 259, "category": "slimming", "stock": 15 },
    { "id": "gusto_coffee_sweet", "name": "قهوه قوستو (بتحليه)", "description": "قهوة قوستو المتميزة بنظام تحلية صحي.", "imageUrl": "https://image2url.com/r2/default/images/1768851565776-dc9f0736-d0a4-4603-9963-180190d8845d.jpg", "price": 200, "category": "slimming", "stock": 18 },
    { "id": "gusto_coffee_plain", "name": "قهوه قوستو (بدون تحليه)", "description": "قهوة قوستو الصافية بدون إضافات.", "imageUrl": "https://image2url.com/r2/default/images/1768852321699-92838856-7af3-4393-913c-b758b0a341a4.png", "price": 200, "category": "slimming", "stock": 15 },
    { "id": "apple_vinegar_org", "name": "خل التفاح العضوي", "description": "خل تفاح عضوي نقي 100% للصحة العامة.", "imageUrl": "https://image2url.com/r2/default/images/1768851588015-6501a0e8-87d8-47a5-b2de-8c843a6c2523.jpg", "price": 35, "category": "slimming", "stock": 100 },
    { "id": "ultra_detox", "name": "شاي الترا ديتوكس", "description": "خلاصة الهندباء البرية لتنقية الجسم من السموم.", "imageUrl": "https://image2url.com/r2/default/images/1768853050384-a3d5bc40-b729-4605-aa46-787ce4bf0f11.jpg", "price": 330, "category": "slimming", "stock": 12 },
    { "id": "fitness_cappuccino", "name": "فتنس كابتشينو", "description": "بخلاصة الجانوديرما والجنسنج والمكا للطاقة والنشاط.", "imageUrl": "https://image2url.com/r2/default/images/1768854021362-da32908d-2dac-4d1d-8c7c-d8e935961406.jpg", "price": 259, "category": "slimming", "stock": 10 },
    { "id": "stevia_sugar", "name": "سكر ستيفيا", "description": "محلي طبيعي خالي من السعرات الحرارية.", "imageUrl": "https://image2url.com/r2/default/images/1768853775418-0a533c73-476d-4d05-8893-61c9c0eaf8f1.jpeg", "price": 35, "category": "slimming", "stock": 200 },
    { "id": "canderel_almond", "name": "سكر كندريل (اللوز)", "description": "بديل السكر بنكهة اللوز المميزة.", "imageUrl": "https://image2url.com/r2/default/images/1768853737039-41ee8e6b-de1d-4c23-a164-d93ddf2ff396.jpg", "price": 69, "category": "slimming", "stock": 40 },

    // منكهات فروتي (Fruity Series)
    { "id": "fruity_lemon", "variantGroupId": "fruity_flavor", "flavor": "ليمون", "name": "منكه فروتي", "description": "منكهات صحية ومركزة لإضافة طعم رائع للماء.", "imageUrl": "https://image2url.com/r2/default/images/1768851625099-ddd09b4a-0b63-42cb-9192-436956743e15.jpg", "price": 195, "category": "slimming", "stock": 20 },
    { "id": "fruity_orange", "variantGroupId": "fruity_flavor", "flavor": "برتقال", "name": "عصير فروتي", "description": "طعم البرتقال المنعش بدون سعرات عالية.", "imageUrl": "https://image2url.com/r2/default/images/1768853129637-ff238074-658f-4017-a886-98e455809493.jpg", "price": 195, "category": "slimming", "stock": 20 },
    { "id": "fruity_straw_kiwi", "variantGroupId": "fruity_flavor", "flavor": "فراولة وكيوي", "name": "عصير فروتي", "description": "مزيج الفراولة والكيوي اللذيذ.", "imageUrl": "https://image2url.com/r2/default/images/1768853193031-38ac214a-f127-4f88-b648-37079ca3d981.jpg", "price": 195, "category": "slimming", "stock": 20 },
    { "id": "fruity_punch", "variantGroupId": "fruity_flavor", "flavor": "بانش فروت", "name": "عصير فروتي", "description": "نكهة البانش فروت الاستوائية.", "imageUrl": "https://image2url.com/r2/default/images/1768853274734-57cdc829-831f-4587-91a1-af210251ddff.jpg", "price": 195, "category": "slimming", "stock": 20 },
    { "id": "fruity_mixed_berry", "variantGroupId": "fruity_flavor", "flavor": "توت مشكل", "name": "عصير فروتي", "description": "نكهة التوت المشكل الغنية.", "imageUrl": "https://image2url.com/r2/default/images/1768853328400-559d7caa-e1a8-49f7-9b50-0c8455212d24.jpg", "price": 195, "category": "slimming", "stock": 20 },
    { "id": "fruity_cola", "variantGroupId": "fruity_flavor", "flavor": "كولا", "name": "عصير فروتي", "description": "طعم الكولا المنعش بطريقة صحية.", "imageUrl": "https://image2url.com/r2/default/images/1768853382411-28d27e16-ea5e-4181-a74b-ce3f389e06a2.jpg", "price": 195, "category": "slimming", "stock": 20 },

    // ال كارنتين (L-Carnitine 3500)
    { "id": "lcarnitine_fruit", "variantGroupId": "lcarnitine_3500", "flavor": "فواكه", "name": "ال كارنتين 3500 (بيزكس)", "description": "حارق دهون سائل بتركيز عالٍ لرفع مستوى الأداء.", "imageUrl": "https://image2url.com/r2/default/images/1768854257730-333f4dd8-1c6d-4b48-9938-0c8808db7294.jpg", "price": 220, "category": "slimming", "stock": 15 },
    { "id": "lcarnitine_waterm", "variantGroupId": "lcarnitine_3500", "flavor": "بطيخ", "name": "ال كارنتين 3500 (بيزكس)", "description": "حارق دهون سائل بتركيز عالٍ لرفع مستوى الأداء.", "imageUrl": "https://image2url.com/r2/default/images/1768854302228-c526ba63-4fb7-4720-8427-e1eef7eecda7.jpeg", "price": 220, "category": "slimming", "stock": 15 },
    { "id": "lcarnitine_blue", "variantGroupId": "lcarnitine_3500", "flavor": "توت أزرق", "name": "ال كارنتين 3500 (بيزكس)", "description": "حارق دهون سائل بتركيز عالٍ لرفع مستوى الأداء.", "imageUrl": "https://image2url.com/r2/default/images/1768854317869-9ff59ec7-3c25-4315-8e02-c7b54425b193.jpg", "price": 220, "category": "slimming", "stock": 15 },

    { "id": "shred_applied_fruit", "name": "ذا شريد (The SHRED)", "flavor": "فواكه", "description": "تركيبة متطورة لدعم حرق الدهون وتحسين الأداء بنكهة الفواكه.", "imageUrl": "https://image2url.com/r2/default/images/1768856390861-d377d07f-9bda-4cba-b06f-1305f4b0cc47.jpg", "price": 180, "category": "slimming", "stock": 25 },

    // ==========================================
    // 2. قسم البروتينات (Proteins)
    // ==========================================
    // آيزو 100 (ISO 100)
    { "id": "iso_100_brownie", "variantGroupId": "iso_100", "flavor": "براوني", "size": "71 حصة", "name": "ISO 100 (ديماتايس)", "description": "أنقى بروتين آيزوليت عالمياً، صفر دهون وسكر.", "imageUrl": "https://image2url.com/r2/default/images/1768911966484-71d1662b-920a-4822-bca5-2113daa72fc9.webp", "price": 399, "category": "protein", "stock": 8 },
    { "id": "iso_100_peanut", "variantGroupId": "iso_100", "flavor": "زبدة فول سوداني", "size": "71 حصة", "name": "ISO 100 (ديماتايس)", "description": "نكهة زبدة الفول السوداني الغنية.", "imageUrl": "https://image2url.com/r2/default/images/1768912574688-dd0c49f8-bceb-4c28-8e11-a3f55caf0846.webp", "price": 399, "category": "protein", "stock": 5 },
    { "id": "iso_100_cookies_bub", "variantGroupId": "iso_100", "flavor": "كوكيز بابلز", "size": "71 حصة", "name": "ISO 100 (ديماتايس)", "description": "نكهة كوكيز بابلز الحصرية والمميزة.", "imageUrl": "https://image2url.com/r2/default/images/1768913384442-ca95343a-4232-4c54-b71f-44e949ae8d8b.webp", "price": 399, "category": "protein", "stock": 10 },
    { "id": "iso_100_vanilla", "variantGroupId": "iso_100", "flavor": "فانيليا", "size": "76 حصة", "name": "ISO 100 (ديماتايس)", "description": "طعم الفانيليا الناعم بامتصاص فائق السرعة.", "imageUrl": "https://image2url.com/r2/default/images/1768938362281-21722606-d70b-4cfd-ab5b-d6f6c28c4639.jpeg", "price": 399, "category": "protein", "stock": 15 },
    { "id": "iso_100_choco", "variantGroupId": "iso_100", "flavor": "شوكولاتة", "size": "71 حصة", "name": "ISO 100 (ديماتايس)", "description": "شوكولاتة غنية لبناء عضلي صافي.", "imageUrl": "https://image2url.com/r2/default/images/1768938503595-8836d6a3-346d-4d41-a21d-d169d95cbf19.jpeg", "price": 399, "category": "protein", "stock": 20 },
    { "id": "iso_100_cookies_cr", "variantGroupId": "iso_100", "flavor": "كوكيز أند كريم", "size": "74 حصة", "name": "ISO 100 (ديماتايس)", "description": "نكهة الكوكيز أند كريم الشهيرة.", "imageUrl": "https://image2url.com/r2/default/images/1768938531316-c706bcdf-7eb0-46a7-be43-01cd67621d5e.jpeg", "price": 399, "category": "protein", "stock": 12 },

    // بيف بروتين (Basix Beef Protein)
    { "id": "basix_beef_67_red", "variantGroupId": "basix_beef_67", "flavor": "ريد بول", "size": "67 حصة", "name": "بيف من شركة بيزكس", "description": "بروتين لحم بقري معزول عالي الجودة.", "imageUrl": "https://image2url.com/r2/default/images/1768939990269-9ca042c4-fa2d-4897-b521-3019917eb33e.jpeg", "price": 320, "category": "protein", "stock": 10 },
    { "id": "basix_beef_67_wat", "variantGroupId": "basix_beef_67", "flavor": "بطيخ", "size": "67 حصة", "name": "بيف من شركة بيزكس", "description": "بروتين لحم بقري معزول عالي الجودة.", "imageUrl": "https://image2url.com/r2/default/images/1768940125309-dc8d08ed-0e4a-4f00-8b9e-954de9a1ee54.webp", "price": 320, "category": "protein", "stock": 8 },
    { "id": "basix_beef_33_red", "variantGroupId": "basix_beef_33", "flavor": "ريد بول", "size": "33 حصة", "name": "بيف من شركة بيزكس", "description": "حجم متوسط مثالي للاستخدام اليومي.", "imageUrl": "https://image2url.com/r2/default/images/1768940145979-fafdc9c3-1d25-4385-8013-95549bc0897d.jpeg", "price": 220, "category": "protein", "stock": 20 },
    { "id": "basix_beef_33_wat", "variantGroupId": "basix_beef_33", "flavor": "بطيخ", "size": "33 حصة", "name": "بيف من شركة بيزكس", "description": "نكهة البطيخ المنعشة.", "imageUrl": "https://image2url.com/r2/default/images/1768940161425-242f1530-ae4d-49ee-bfae-6f8bbdeb3741.jpeg", "price": 220, "category": "protein", "stock": 15 },
    { "id": "basix_beef_33_vimto", "variantGroupId": "basix_beef_33", "flavor": "فيمتو", "size": "33 حصة", "name": "بيف من شركة بيزكس", "description": "نكهة الفيمتو الأصلية المميزة.", "imageUrl": "https://image2url.com/r2/default/images/1768940184537-bb7b952c-473b-43ad-9438-e463efcc7c76.jpeg", "price": 220, "category": "protein", "stock": 25 },
    { "id": "basix_beef_33_peach", "variantGroupId": "basix_beef_33", "flavor": "خوخ مع شاي مثلج", "size": "33 حصة", "name": "بيف من شركة بيزكس", "description": "نكهة الخوخ الفريدة.", "imageUrl": "https://image2url.com/r2/default/images/1768940198630-af6f249f-171d-46b6-a491-a67b65b73257.jpeg", "price": 220, "category": "protein", "stock": 12 },
    { "id": "basix_beef_33_blue", "variantGroupId": "basix_beef_33", "flavor": "توت أزرق", "size": "33 حصة", "name": "بيف من شركة بيزكس", "description": "نكهة التوت الأزرق المنعشة.", "imageUrl": "https://image2url.com/r2/default/images/1768940296266-b8311fbf-6154-4f2c-9437-46fd56b77113.webp", "price": 220, "category": "protein", "stock": 18 },

    // بيف إكس بي (Beef XP Applied)
    { "id": "beefxp_mixed", "variantGroupId": "beef_xp", "flavor": "توت مشكل", "size": "60 حصة", "name": "بيف اكس بي (Applied)", "description": "بروتين بقري نقي 100% بدون لاكتوز.", "imageUrl": "https://image2url.com/r2/default/images/1768939225870-068f7f65-ae8b-4abc-a362-09917a1d370c.jpg", "price": 299, "category": "protein", "stock": 10 },
    { "id": "beefxp_blue", "variantGroupId": "beef_xp", "flavor": "توت أزرق", "size": "60 حصة", "name": "بيف اكس بي (Applied)", "description": "نكهة التوت الأزرق المنعشة.", "imageUrl": "https://image2url.com/r2/default/images/1768939242437-8d5743ac-a4fa-4544-b71d-0f0f25e41f43.jpg", "price": 299, "category": "protein", "stock": 10 },
    { "id": "beefxp_cola", "variantGroupId": "beef_xp", "flavor": "كولا", "size": "60 حصة", "name": "بيف اكس بي (Applied)", "description": "نكهة الكولا اللذيذة.", "imageUrl": "https://image2url.com/r2/default/images/1768939279747-5e808f2c-d15f-4d18-8890-50332833c3b2.jpg", "price": 299, "category": "protein", "stock": 10 },
    { "id": "beefxp_pine", "variantGroupId": "beef_xp", "flavor": "أناناس", "size": "60 حصة", "name": "بيف اكس بي (Applied)", "description": "نكهة الأناناس الاستوائية.", "imageUrl": "https://image2url.com/r2/default/images/1768939296664-00ea6245-f65e-41a8-97f7-7d1a3b6d6d67.jpg", "price": 299, "category": "protein", "stock": 8 },
    { "id": "beefxp_straw_berry", "variantGroupId": "beef_xp", "flavor": "توت مع فراولة", "size": "60 حصة", "name": "بيف اكس بي (Applied)", "description": "مزيج التوت والفراولة.", "imageUrl": "https://image2url.com/r2/default/images/1768939316504-04b32b69-ff62-4c24-b90c-ca260aab4bbe.webp", "price": 299, "category": "protein", "stock": 12 },

    // منتجات الضخامة (Mass Gainers)
    { "id": "labrada_mass_choco", "variantGroupId": "labrada_mass", "flavor": "شوكولاتة", "size": "12 باوند", "name": "مصل ماس جينر (لابرادا)", "description": "أقوى مكمل للضخامة العضلية وزيادة الوزن.", "imageUrl": "https://image2url.com/r2/default/images/1768911446533-1e2f5891-3db3-4fad-8fa9-1dcb822c238a.webp", "price": 429, "category": "protein", "stock": 10 },
    { "id": "labrada_mass_vanilla", "variantGroupId": "labrada_mass", "flavor": "فانيليا", "size": "12 باوند", "name": "مصل ماس جينر (لابرادا)", "description": "تركيبة متكاملة للضخامة بنكهة الفانيليا.", "imageUrl": "https://image2url.com/r2/default/images/1768911511358-a4a2d5d5-cecf-4d0c-9361-ef1124c8ed08.jpg", "price": 429, "category": "protein", "stock": 8 },
    { "id": "serious_mass_vanilla_12", "variantGroupId": "serious_mass_12", "flavor": "فانيليا", "size": "12 باوند", "name": "سيرياس ماس (ON)", "description": "المكمل الأشهر عالمياً لزيادة الوزن والكتلة.", "imageUrl": "https://image2url.com/r2/default/images/1768911534698-8932f327-ec26-47c8-b94b-ab0215ebddb8.webp", "price": 429, "category": "protein", "stock": 15 },
    { "id": "serious_mass_choco_12", "variantGroupId": "serious_mass_12", "flavor": "شوكولاتة", "size": "12 باوند", "name": "سيرياس ماس (ON)", "description": "زيادة وزن حقيقية وطعم رائع.", "imageUrl": "https://image2url.com/r2/default/images/1768911616295-badc0037-26bc-48ae-ba70-70a515364bbd.webp", "price": 429, "category": "protein", "stock": 12 },
    { "id": "serious_mass_choco_6", "name": "سيريس مس (6 باوند)", "description": "الحجم الصغير لزيادة الوزن والكتلة.", "imageUrl": "https://image2url.com/r2/default/images/1768913269378-ce41f299-1194-4f66-9b69-9b0886f3549c.webp", "price": 290, "category": "protein", "stock": 10 },
    { "id": "mass_tech_elite", "name": "ماس تيك اليت (MuscleTech)", "description": "كوكيز اند كريم، حجم 6 باوند للضخامة.", "imageUrl": "https://image2url.com/r2/default/images/1768911939073-100212c7-2498-4610-a289-6ce546c43ea7.jpeg", "price": 350, "category": "protein", "stock": 5 },
    { "id": "basix_total_gainer", "name": "توتال جينر (بيزكس)", "description": "حجم 15 باوند ضخم، نكهة الشوكولاتة.", "imageUrl": "https://image2url.com/r2/default/images/1768912073363-fb82d362-ff28-475d-9e20-dce26a31ca20.jpeg", "price": 429, "category": "protein", "stock": 7 },
    { "id": "super_mass_gainer", "name": "سوبر ماس جينر (ديماتيز)", "description": "6 باوند شوكولاتة للضخامة.", "imageUrl": "https://image2url.com/r2/default/images/1768912984368-89e2ad8a-c0d7-4c7a-a940-64ea8d7660d8.webp", "price": 350, "category": "protein", "stock": 6 },

    // واي بروتين متنوع
    { "id": "hydro_whey_on", "name": "هيدرو واي بروتين (ON)", "description": "أسرع أنواع البروتين امتصاصاً.", "imageUrl": "https://image2url.com/r2/default/images/1768913307896-aaa9a161-bd24-4847-9fb9-7fb2c20616f6.webp", "price": 419, "category": "protein", "stock": 5 },
    { "id": "bpi_whey_hd", "name": "بي بي اي واي اتش دي", "description": "50 حصة شوكولاتة لبناء العضلات.", "imageUrl": "https://image2url.com/r2/default/images/1768913331533-0c659dd2-cca3-456a-809a-316f8ee0344e.webp", "price": 299, "category": "protein", "stock": 12 },
    { "id": "whey_gold_on", "name": "واي جولد ستاندرد (ON)", "description": "المعيار الذهبي لبروتين الواي.", "imageUrl": "https://image2url.com/r2/default/images/1768913356035-799e51fb-a40c-4680-bb00-c35e4bf116e1.webp", "price": 399, "category": "protein", "stock": 10 },
    { "id": "clear_whey_app", "name": "كلير واي بروتين (10 حصص)", "description": "بروتين خفيف كالماء بنكهة الفراولة.", "imageUrl": "https://image2url.com/r2/default/images/1768940995806-5cdfd009-3270-45cb-a8af-b3d9d9101d6a.jpeg", "price": 69, "category": "protein", "stock": 25 },
    { "id": "critical_whey_caram", "variantGroupId": "critical_whey", "flavor": "كراميل مملح", "size": "67 حصة", "name": "كريتيكال واي (Applied)", "description": "مزيج بروتين ممتاز لبناء العضلات.", "imageUrl": "https://image2url.com/r2/default/images/1768941020097-68207877-0c2f-4b58-a377-41b248bdea81.webp", "price": 299, "category": "protein", "stock": 14 },
    { "id": "critical_whey_choco", "variantGroupId": "critical_whey", "flavor": "شوكليت ميلك شيك", "size": "67 حصة", "name": "كريتيكال واي (Applied)", "description": "طعم الشوكولاتة الكلاسيكي الرائع.", "imageUrl": "https://image2url.com/r2/default/images/1768941151243-a3e10970-5cf5-4178-adc1-41d5f6b26c7d.webp", "price": 299, "category": "protein", "stock": 18 },

    // ==========================================
    // 3. قسم الكرياتين والأداء (Creatine & Performance)
    // ==========================================
    { "id": "arginine_basix", "name": "ارجنين (بيزكس)", "description": "لزيادة ضخ الدم وتوسيع الأوعية الدموية.", "imageUrl": "https://image2url.com/r2/default/images/1768896898362-ec634665-b55d-483c-be95-2df3cf4b87b6.png", "price": 160, "category": "creatine", "stock": 40 },
    { "id": "citrulline_basix", "name": "سترولين (بيزكس)", "description": "لزيادة النشاط والتحمل العضلي.", "imageUrl": "https://image2url.com/r2/default/images/1768896958811-b99d733a-9ceb-4080-80f2-a9dc2cd21a93.jpg", "price": 160, "category": "creatine", "stock": 35 },
    { "id": "creatine_basix", "name": "كرياتين (بيزكس)", "description": "كرياتين مونوهيدرات نقي لزيادة القوة.", "imageUrl": "https://image2url.com/r2/default/images/1768897011373-f2536001-4afd-4b19-88ea-2fafa180084d.jpg", "price": 160, "category": "creatine", "stock": 50 },
    { "id": "beta_alanine_basix", "name": "بيتالانين (بيزكس)", "description": "لتقليل التعب العضلي وزيادة مدة التمرين.", "imageUrl": "https://image2url.com/r2/default/images/1768897053295-43780eb1-b051-4270-aa35-c4d17ba29f4b.jpg", "price": 160, "category": "creatine", "stock": 30 },
    { "id": "creatine_labrada", "name": "كرياتين لابرادا", "description": "كرياتين عالي النقاء لنتائج سريعة.", "imageUrl": "https://image2url.com/r2/default/images/1768897468199-22b8b82b-5f3a-44b8-9106-25d69e17ea7a.webp", "price": 199, "category": "creatine", "stock": 15 },
    { "id": "creatine_applied", "name": "كرياتين ابلايد نيوتريشن", "description": "كرياتين ميكرونايزد من شركة أبلايد.", "imageUrl": "https://image2url.com/r2/default/images/1768897505068-6f15da36-18c1-4b03-9dfb-13a13a3c1c33.png", "price": 130, "category": "creatine", "stock": 25 },
    { "id": "kre_alkalyn_efx", "name": "كرياتين كريا الكلين (EFX)", "description": "كرياتين بفر متميز بامتصاص فائق.", "imageUrl": "https://image2url.com/r2/default/images/1768897524561-74f174be-70c3-403e-94b0-9f001fe54be8.webp", "price": 150, "category": "creatine", "stock": 12 },
    { "id": "creatine_nutrex", "name": "كرياتين نيوتريكس", "description": "كرياتين نقي من شركة نيوتريكس العالمية.", "imageUrl": "https://image2url.com/r2/default/images/1768897544686-67a64ed5-1f72-4997-8075-55647befa18b.webp", "price": 119, "category": "creatine", "stock": 20 },
    { "id": "creatine_on", "name": "كرياتين اوبتيموم نيوتريشن", "description": "كرياتين ON الشهير بنقائه العالي.", "imageUrl": "https://image2url.com/r2/default/images/1768897568455-f8fc5d51-57ee-48fe-b2b8-d2d97eedf216.webp", "price": 199, "category": "creatine", "stock": 15 },

    // ==========================================
    // 4. قسم الطاقة والباور (Pre-Workout & Energy)
    // ==========================================
    { "id": "lasir_tropical", "name": "لازير - تروبيكال بامب", "description": "مكمل طاقة استثنائي بنكهة التروبيكال.", "imageUrl": "https://image2url.com/r2/default/images/1768898988173-ee842189-0ab2-4862-9c19-b2f2b0f32818.jpeg", "price": 185, "category": "energy", "stock": 10 },
    
    // سي 4 (C4 Energy)
    { "id": "c4_watermelon", "variantGroupId": "c4_pow", "flavor": "بطيخ", "name": "سي 4 (C4 Energy)", "description": "طاقة ونشاط متفجر قبل التمرين.", "imageUrl": "https://image2url.com/r2/default/images/1768899032954-9de42756-9288-423d-a38e-ba59c38f8418.webp", "price": 165, "category": "energy", "stock": 20 },
    { "id": "c4_grape", "variantGroupId": "c4_pow", "flavor": "عنب", "name": "سي 4 (C4 Energy)", "description": "نكهة العنب الرائعة لطاقة التمرين.", "imageUrl": "https://image2url.com/r2/default/images/1768899065738-ede3e617-71de-492b-9be3-d6bccc33d6be.webp", "price": 165, "category": "energy", "stock": 15 },
    { "id": "c4_fruit_punch", "variantGroupId": "c4_pow", "flavor": "عصير فواكه", "name": "سي 4 (C4 Energy)", "description": "نكهة فواكه منعشة لطاقة تدوم.", "imageUrl": "https://image2url.com/r2/default/images/1768899085858-f6bcb507-569e-4703-9a07-eebba9ae76e7.jpeg", "price": 165, "category": "energy", "stock": 12 },

    // اي بي اي (ABE Pre-workout)
    { "id": "abe_fruit_p", "variantGroupId": "abe_pow", "flavor": "عصير فواكه", "name": "اي بي اي (ABE)", "description": "مكمل الطاقة الشهير من شركة أبلايد.", "imageUrl": "https://image2url.com/r2/default/images/1768899187814-3b192eb6-b4b3-487a-aa66-647e9134e417.webp", "price": 130, "category": "energy", "stock": 20 },
    { "id": "abe_redbull", "variantGroupId": "abe_pow", "flavor": "ريد بول", "name": "اي بي اي (ABE)", "description": "طاقة الريدبول في مكمل رياضي.", "imageUrl": "https://image2url.com/r2/default/images/1768899206191-0c53099e-6777-4797-b46a-1a8ae57d67ee.webp", "price": 130, "category": "energy", "stock": 18 },
    { "id": "abe_blue_r", "variantGroupId": "abe_pow", "flavor": "توت أزرق مثلج", "name": "اي بي اي (ABE)", "description": "انتعاش التوت الأزرق قبل التمرين.", "imageUrl": "https://image2url.com/r2/default/images/1768899226320-5078d7b0-b808-4455-ad84-eeb0013a04d1.webp", "price": 130, "category": "energy", "stock": 22 },

    // عصائر اي بي اي (ABE Juices) - 15 ريال
    { "id": "abe_j_grape", "variantGroupId": "abe_j", "flavor": "عنب", "name": "عصير اي بي اي (ABE)", "description": "عصير طاقة جاهز للشرب بنكهة العنب.", "imageUrl": "https://image2url.com/r2/default/images/1768902046902-010ad7e7-4485-4b91-8389-8e7441b15172.jpeg", "price": 15, "category": "energy", "stock": 50 },
    { "id": "abe_j_candy", "variantGroupId": "abe_j", "flavor": "كاندي", "name": "عصير اي بي اي (ABE)", "description": "طعم الكاندي المنعش للطاقة والنشاط.", "imageUrl": "https://image2url.com/r2/default/images/1768902064601-7f4c8ffa-6240-4e13-9bab-e31ee005ae43.jpeg", "price": 15, "category": "energy", "stock": 45 },
    { "id": "abe_j_red", "variantGroupId": "abe_j", "flavor": "ريد بول", "name": "عصير اي بي اي (ABE)", "description": "نكهة الريد بول الشهيرة في عصير طاقة منعش.", "imageUrl": "https://image2url.com/r2/default/images/1768902089755-b77483e4-1844-4e2a-96c8-161896c6ddba.jpeg", "price": 15, "category": "energy", "stock": 50 },
    { "id": "abe_j_blue", "variantGroupId": "abe_j", "flavor": "توت أزرق", "name": "عصير اي بي اي (ABE)", "description": "انتعاش التوت الأزرق في عصير طاقة جاهز.", "imageUrl": "https://image2url.com/r2/default/images/1768997692640-c0354225-10c1-4b8d-be05-e35c7735acd2.jpeg", "price": 15, "category": "energy", "stock": 40 },

    // عصائر هايب (Hype Energy)
    { "id": "hype_original", "variantGroupId": "hype_dr", "flavor": "أوريجينال", "name": "عصير هايب (Hype)", "description": "عصير طاقة كلاسيكي منعش.", "imageUrl": "https://image2url.com/r2/default/images/1768900296328-953b82c2-4e97-40e4-8e1a-0ce30a59bc0e.jpeg", "price": 14, "category": "energy", "stock": 50 },
    { "id": "hype_tropical", "variantGroupId": "hype_dr", "flavor": "تروبيكال", "name": "عصير هايب (Hype)", "description": "طعم الفواكه الاستوائية.", "imageUrl": "https://image2url.com/r2/default/images/1768900340415-a955e6c1-8344-441c-89d9-94624d7f6382.webp", "price": 14, "category": "energy", "stock": 40 },

    // ==========================================
    // 5. الأداء والكربوهيدرات (Athlete & Carbs)
    // ==========================================
    { "id": "cor_strawberry", "name": "كريم اوف رايس (فراولة)", "description": "وجبة كربوهيدرات سريعة ومثالية قبل التمرين، خصم خاص لعملائنا.", "imageUrl": "https://image2url.com/r2/default/images/1768904476596-36d26096-d26d-4a09-b437-4665fa549caf.jpeg", "price": 200, "salePrice": 100, "category": "athlete", "stock": 20 },
    { "id": "cor_unflav", "name": "كريم اوف رايس (بدون طعم)", "description": "67 حصة بدون نكهة، كربوهيدرات نقية.", "imageUrl": "https://image2url.com/r2/default/images/1768904840219-6aa0d45d-fec2-4712-9b3c-b63e2dc6eeeb.jpeg", "price": 200, "category": "athlete", "stock": 15 },
    { "id": "cor_toffee", "name": "كريم اوف رايس (توفي)", "description": "67 حصة نكهة التوفي اللذيذة.", "imageUrl": "https://image2url.com/r2/default/images/1768904869283-3b9d1c8b-2be7-4fc7-b334-8e1d18183730.webp", "price": 200, "category": "athlete", "stock": 18 },

    // ==========================================
    // 6. الصحة والفيتامينات (Health & Vitamins)
    // ==========================================
    { "id": "on_multi_men_v2", "name": "مالتي فيتامين للرجال (ON)", "description": "أوبتي مين من شركة أوبتيموم نيوتريشن، الفيتامينات الأساسية لصحة الرجل.", "imageUrl": "https://image2url.com/r2/default/images/1768902930992-d603fec9-7db5-4824-a421-dcf0aff67b38.jpg", "price": 199, "category": "vitamins", "stock": 25 },
    { "id": "collagen_applied", "name": "كولاجين بقري (Applied)", "description": "نكهة تروبيكال، يدعم صحة المفاصل والشعر والبشرة.", "imageUrl": "https://image2url.com/r2/default/images/1768904763562-bab85fd2-39e5-40f2-a1d8-97bcd3d0c081.jpeg", "price": 180, "category": "vitamins", "stock": 12 },
    { "id": "collagen_basix", "name": "كولاجين بيبتايد (Basix)", "description": "ببتيدات الكولاجين النقية لامتصاص مثالي.", "imageUrl": "https://image2url.com/r2/default/images/1768904789205-11b83de9-037b-4d6a-9fa0-a966da0ffd77.webp", "price": 199, "category": "vitamins", "stock": 10 },
    { "id": "amino_applied", "name": "احماض امنيه (Applied)", "description": "مزيج أحماض أمينية كاملة للاستشفاء العضلي.", "imageUrl": "https://image2url.com/r2/default/images/1768904731019-40c10d1c-c7ad-419f-ba6f-503cd5c2d54c.webp", "price": 160, "category": "vitamins", "stock": 15 }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
    {
      "id": "1",
      "title": "دليلك لاختيار المكمل المناسب في حلم الوزن",
      "content": "نقدم لك أفضل المكملات العالمية المختارة بعناية لتناسب أهدافك الصحية والبدنية سواء كنت تبحث عن بناء العضلات أو خسارة الوزن.",
      "date": "2024-05-20",
      "imageUrl": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
      "author": "إدارة المركز"
    }
];

export const INITIAL_DISCOUNTS: DiscountCode[] = [
    { "id": "d1", "code": "HULUM2025", "type": "percentage", "value": 10, "isActive": true }
];
