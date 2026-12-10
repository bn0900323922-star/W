export type SvgProductMotif =
  | 'bento'
  | 'ramen'
  | 'bakery'
  | 'fruit'
  | 'snack_bag'
  | 'chocolate'
  | 'drink_can'
  | 'tea_cup'
  | 'wine_bottle'
  | 'liquor_glass'
  | 'lighter'
  | 'cig_case'
  | 'tissue'
  | 'cleaning'
  | 'bath_care'
  | 'storage_box'
  | 'umbrella'
  | 'stationery'
  | 'appliance_pot'
  | 'appliance_fan'
  | 'appliance_lamp'
  | 'appliance_humid'
  | 'game_controller'
  | 'game_disc'
  | 'game_keyboard'
  | 'figurine_stand'
  | 'blind_box'
  | 'plush_doll'
  | 'furniture_chair'
  | 'furniture_desk'
  | 'furniture_sofa'
  | 'furniture_bed'
  | 'cosmetic_jar'
  | 'lipstick'
  | 'apparel_coat'
  | 'bag_tote'
  | 'shoe_pair'
  | 'watch_dial'
  | 'headphone'
  | 'camera';

export interface SvgArtSpec {
  idNum: number;
  title: string;
  badge: string;
  description?: string;
  category?: string;
  shopName?: string;
  motif: SvgProductMotif;
  c1: string;
  c2: string;
  bg1: string;
  bg2: string;
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function detectSpecificItemKind(spec: SvgArtSpec): string {
  const t = `${spec.title} ${spec.badge || ''} ${spec.description || ''}`;
  const has = (...keys: string[]) => keys.some((k) => t.includes(k));

  // 美食生鲜
  if (has('牛排', '西冷')) return 'steak_skillet';
  if (has('吊龙', '羊腿肉', '铜锅')) return 'sliced_meat_tray';
  if (has('拉面', '乌冬', '云吞', '抄手', '酸菜鱼', '冬阴功')) return 'noodle_soup_bowl';
  if (has('部队火锅', '毛血旺', '自热小火锅')) return 'hotpot_pan';
  if (has('寿喜烧')) return 'sukiyaki_pot';
  if (has('波奇饭')) return 'poke_bowl';
  if (has('可颂')) return 'croissant_plate';
  if (has('虾饺', '烧麦')) return 'bamboo_steamer';
  if (has('生煎')) return 'shengjian_pan';
  if (has('法棍')) return 'baguette_board';
  if (has('碱水结', '肉桂卷')) return 'pretzel_roll';
  if (has('草莓')) return 'strawberry_basket';
  if (has('车厘子')) return 'cherry_cluster';
  if (has('贵妃芒', '芒果')) return 'mango_halves';
  if (has('青提', '阳光玫瑰')) return 'grape_cluster';
  if (has('蓝莓')) return 'blueberry_punnet';
  if (has('苹果')) return 'apple_cut';
  if (has('千层面')) return 'lasagna_dish';
  if (has('紫米饭团', '饭团')) return 'onigiri_nori';
  if (has('鳗鱼蒲烧')) return 'unagi_lacquer';
  if (has('虾滑', '牛肉丸')) return 'meatball_skewer';
  if (has('意面')) return 'pasta_swirl';
  if (has('稻花香', '大米')) return 'rice_sack';
  if (has('鲜鸡蛋', '鸡蛋')) return 'egg_carton';
  if (has('扇贝粉丝')) return 'scallop_shell';
  if (has('吐司')) return 'milk_toast';
  if (has('烩饭')) return 'risotto_bowl';
  if (has('贝果')) return 'bagel_lox';
  if (has('小龙虾尾')) return 'crayfish_box';
  if (has('沙拉盒', '芝麻菜')) return 'salad_bowl';
  if (has('鸡胸餐')) return 'fitness_bento';
  if (has('大馄饨')) return 'wonton_spoon';
  if (has('橄榄油')) return 'olive_oil_bottle';

  // 零食夜宵
  if (has('波浪薯片', '薯片')) return 'chips_canister';
  if (has('苏打饼干')) return 'cracker_tin';
  if (has('猪肉脯')) return 'jerky_pouch';
  if (has('黑松露巧克力')) return 'truffle_box';
  if (has('魔芋爽')) return 'konjac_spicy';
  if (has('坚果冻干')) return 'nut_mix_jar';
  if (has('锅巴')) return 'rice_crust_pack';
  if (has('流心小蛋糕', '熔岩')) return 'lava_cake';
  if (has('果汁糖', '软糖')) return 'fruit_gummy_jar';
  if (has('火鸡面')) return 'spicy_cup_noodle';
  if (has('山核桃')) return 'pecan_dish';
  if (has('麻薯团')) return 'daifuku_halved';
  if (has('烤鱿鱼丝')) return 'squid_shreds';
  if (has('虎皮凤爪', '鸡爪')) return 'claw_jar';
  if (has('燕麦脆')) return 'granola_bowl';
  if (has('果冻布丁')) return 'jelly_cup';
  if (has('棒棒糖')) return 'lollipop_jar';
  if (has('牛肉条', '风干')) return 'beef_jerky_board';
  if (has('曲奇')) return 'cookie_round_tin';
  if (has('蚕豆', '瓜子')) return 'broadbean_bag';
  if (has('脆笋', '海带结', '卤藕')) return 'spicy_bamboo_jar';
  if (has('威化棒')) return 'wafer_bars';
  if (has('鸡蛋仔')) return 'bubble_waffle';
  if (has('冻干榴莲')) return 'durian_chunks';
  if (has('玉米酥脆棒')) return 'corn_puff_sticks';
  if (has('蛋挞')) return 'egg_tart_pair';
  if (has('海苔卷脆米饼')) return 'nori_rice_cracker';
  if (has('蜂蜜黄油杏仁')) return 'honey_almonds';
  if (has('铜锣烧')) return 'dorayaki_stack';
  if (has('咖啡焦糖硬糖')) return 'coffee_candy_tin';
  if (has('黑巧克力豆')) return 'choco_beans_pack';
  if (has('牛轧糖')) return 'nougat_bars';
  if (has('烤海苔碎')) return 'seaweed_canister';
  if (has('烤玉米台式香肠', '香肠')) return 'sausage_skewer';
  if (has('山楂球')) return 'hawthorn_balls';
  if (has('手指脆饼干')) return 'ladyfinger_box';
  if (has('红薯干')) return 'sweet_potato_strips';
  if (has('鸭脖鸭锁骨')) return 'duck_neck_tub';

  // 日用必需 & 生活杂物
  if (has('洗衣凝珠')) return 'laundry_pods_tub';
  if (has('卷筒卫生纸')) return 'toilet_paper_rolls';
  if (has('酒精便携湿巾')) return 'wipes_pack';
  if (has('沐浴露', '身体乳')) return 'pump_dispenser';
  if (has('洗发水', '私密贴身衣物手洗液')) return 'tall_shampoo_bottle';
  if (has('牙膏')) return 'toothpaste_tube';
  if (has('宽头牙刷')) return 'toothbrush_set';
  if (has('垃圾袋')) return 'trash_roll';
  if (has('洗洁精')) return 'dish_soap_pump';
  if (has('衣领净', '水垢', '防油烟湿巾', '喷雾瓶', '清洁剂')) return 'trigger_spray_bottle';
  if (has('急救医药')) return 'first_aid_kit';
  if (has('洗脸巾')) return 'facial_cotton_roll';
  if (has('抹布卷')) return 'cloth_roll';
  if (has('碱性电池')) return 'battery_blister';
  if (has('吸色片', '护衣片', '卫生巾')) return 'sheet_box';
  if (has('香薰片')) return 'scent_sachet';
  if (has('透明防水防滑贴', '魔术贴扎带')) return 'tape_roll';
  if (has('洗手凝露', '止痒走珠')) return 'pocket_sanitizer';
  if (has('洗衣机槽', '泡腾')) return 'effervescent_tabs';
  if (has('创可贴')) return 'bandage_box';
  if (has('保鲜膜袋', '保鲜袋')) return 'ziplock_box';
  if (has('手动剃须刀')) return 'razor_stand';
  if (has('热敷眼罩')) return 'sleep_eye_mask';
  if (has('防撞门吸', '保护套')) return 'silicone_pads';
  if (has('除味盒')) return 'charcoal_box';
  if (has('百洁布')) return 'scrub_sponge';
  if (has('球鞋泡沫慕斯')) return 'shoe_foam_brush';
  if (has('管道疏通')) return 'drain_granules';
  if (has('指甲剪套装')) return 'manicure_case';
  if (has('压缩毛巾')) return 'compressed_towels';
  if (has('植绒无痕衣架')) return 'velvet_hangers';
  if (has('粘毛除絮滚筒')) return 'lint_roller';
  if (has('桌垫清洁刷')) return 'groove_brush';
  if (has('睡眠降噪') || has('耳塞')) return 'earplugs_case';
  if (has('LED灯泡')) return 'led_bulb';
  if (has('化妆品收纳盒')) return 'acrylic_drawer_box';
  if (has('衣物防尘牛津收纳箱')) return 'fabric_bin';
  if (has('冰箱侧挂调料架')) return 'magnetic_spice_rack';
  if (has('螺丝刀维修盒')) return 'precision_bit_kit';
  if (has('黄铜压书镇')) return 'brass_ruler_set';
  if (has('斜口笔筒')) return 'angled_pen_caddy';
  if (has('理线扣')) return 'magnetic_cable_clips';
  if (has('钛合金野营便携折刀')) return 'edc_folding_tool';
  if (has('硅藻土速干杯垫')) return 'stone_coasters';
  if (has('拼贴贴纸')) return 'washi_sticker_set';
  if (has('绿植花盆')) return 'planter_duo';
  if (has('番茄钟')) return 'pomodoro_timer';
  if (has('折叠硅胶压缩随行碗杯')) return 'collapsible_cup';
  if (has('削笔机')) return 'pencil_sharpener';
  if (has('卡片镜与折梳')) return 'metal_pocket_mirror';
  if (has('浴室挂钩')) return 'suction_hooks';
  if (has('棉线杯套')) return 'woven_cup_sling';
  if (has('活页打孔器')) return 'hole_puncher';
  if (has('证件防消磁卡套')) return 'id_card_sleeve';
  if (has('缝纫补衣迷你针线盒')) return 'sewing_kit_box';
  if (has('冰箱贴留言夹')) return 'cat_magnets';
  if (has('取物钳')) return 'grabber_claw';
  if (has('手机平板多角度支架')) return 'wood_tablet_stand';
  if (has('桌面小闹钟')) return 'analog_alarm_clock';
  if (has('旅行洗漱包')) return 'toiletry_hang_bag';
  if (has('陶瓷钥匙玄关托盘')) return 'ceramic_key_tray';
  if (has('盲盒阶梯展示架')) return 'stepped_acrylic_case';
  if (has('应急手电筒')) return 'tactical_flashlight';
  if (has('黑墨水笔')) return 'gel_pen_pack';
  if (has('尼龙抽绳环保袋')) return 'drawstring_nylon_pouch';
  if (has('开瓶开罐器')) return 'sommelier_opener';
  if (has('橱柜衣柜小夜灯')) return 'led_sensor_bar';
  if (has('丁烷罐')) return 'butane_canister';

  // 烟酒饮品
  if (has('威士忌')) return 'whisky_amber_bottle';
  if (has('小麦精酿啤酒')) return 'craft_beer_cans';
  if (has('纯米大吟酿')) return 'sake_bottle_cup';
  if (has('草本金酒')) return 'gin_botanical_bottle';
  if (has('微气泡白葡萄酒')) return 'sparkling_wine';
  if (has('白桃乳酸沙瓦')) return 'chuhai_cans';
  if (has('黑朗姆酒与百利甜')) return 'dual_liqueur_glasses';
  if (has('莫吉托')) return 'mojito_cans';
  if (has('青葡萄烧酒')) return 'soju_green_bottles';
  if (has('桑格利亚果酒')) return 'sangria_carafe';
  if (has('冰球酒杯对')) return 'rocks_glass_iceball';
  if (has('雪茄烟灰缸与剪')) return 'walnut_ashtray';
  if (has('弹出烟盒')) return 'slim_cig_case';
  if (has('柚子甜酒')) return 'yuzu_bottle';
  if (has('过滤烟嘴')) return 'filter_tips_pack';
  if (has('冰滴玻璃冷萃')) return 'cold_drip_tower';
  if (has('桂花冰酿米酒')) return 'osmanthus_rice_wine';
  if (has('生椰厚乳丝绒拿铁')) return 'iced_latte_bottles';
  if (has('五十铃抹茶粉')) return 'matcha_whisk_bowl';
  if (has('冷泡高山乌龙茶包')) return 'tea_pouch_jar';
  if (has('红西柚复合果汁')) return 'grapefruit_juice_bottle';
  if (has('锡兰红茶黑白淡奶')) return 'hk_milk_tea_bottle';
  if (has('巴黎水')) return 'perrier_green_bottle';
  if (has('助眠茶')) return 'chamomile_teapot';
  if (has('挂耳黑咖啡')) return 'drip_coffee_packet';
  if (has('苏打汽水')) return 'lychee_soda_cans';
  if (has('热红酒香料包')) return 'mulled_wine_kit';
  if (has('单枞冰茶')) return 'lemon_tea_bottle';
  if (has('爆珠口含片')) return 'mint_pearls_tin';
  if (has('苹果醋气泡')) return 'apple_cider_can';
  if (has('姜母红枣桂圆')) return 'ginger_tea_cubes';
  if (has('玻璃烟灰缸防风带盖')) return 'covered_crystal_ashtray';

  // 小家电
  if (has('空气炸锅')) return 'air_fryer_window';
  if (has('浓缩咖啡机')) return 'espresso_machine';
  if (has('超声波加湿器')) return 'mist_humidifier';
  if (has('高速静音电吹风机')) return 'supersonic_hairdryer';
  if (has('手冲温控电水壶')) return 'gooseneck_kettle';
  if (has('电煮锅')) return 'electric_skillet_pot';
  if (has('循环小风扇')) return 'circulator_fan';
  if (has('蒸汽挂烫机')) return 'handheld_steamer';
  if (has('吸尘除螨仪')) return 'handheld_vacuum';
  if (has('暖杯器')) return 'cup_warmer_pad';
  if (has('多士炉')) return 'retro_toaster';
  if (has('破壁豆浆榨汁杯')) return 'portable_blender';
  if (has('小暖风机')) return 'ceramic_heater';
  if (has('电饭煲')) return 'mini_rice_cooker';
  if (has('超声波眼镜首饰')) return 'ultrasonic_bath';
  if (has('华夫饼')) return 'waffle_press';
  if (has('美式滴滤咖啡小壶')) return 'drip_coffee_maker';
  if (has('烘焙秤')) return 'digital_kitchen_scale';
  if (has('电动红酒开瓶器')) return 'electric_corkscrew';
  if (has('空气除烟净味净化器')) return 'air_purifier_tower';
  if (has('奶泡搅拌棒')) return 'milk_frother_stand';
  if (has('磨豆研香料')) return 'coffee_grinder';
  if (has('除湿机')) return 'dehumidifier_unit';
  if (has('卧室小冰箱')) return 'mini_fridge';
  if (has('颈部脉冲')) return 'neck_massager';
  if (has('足浴盆')) return 'foot_spa_tub';
  if (has('干鞋器')) return 'shoe_dryer_horns';
  if (has('剃毛器')) return 'fabric_shaver';
  if (has('绞肉切蒜')) return 'glass_chopper';
  if (has('洗袜内衣小滚筒')) return 'mini_washer_drum';
  if (has('烧烤盘')) return 'electric_grill_pan';
  if (has('即热桌面饮水机')) return 'instant_water_dispenser';
  if (has('标签打印机')) return 'thermal_label_printer';
  if (has('真空封口')) return 'vacuum_sealer';
  if (has('星空日落氛围投影灯')) return 'sunset_projector_lamp';
  if (has('无线充电折叠小夜灯蓝牙音箱')) return 'nightlight_speaker_dock';
  if (has('烘袜鞋盒')) return 'uv_sterilizer_box';
  if (has('养生玻璃壶')) return 'glass_health_kettle';

  // 网络游戏 & 外设
  if (has('Steam')) return 'steam_wallet_card';
  if (has('Switch Online') || has('任亏券')) return 'nintendo_voucher_card';
  if (has('PlayStation')) return 'psn_card';
  if (has('Xbox')) return 'xbox_pass_card';
  if (has('游戏手柄')) return 'hall_gamepad';
  if (has('游戏鼠标')) return 'ultralight_mouse';
  if (has('电竞游戏键盘')) return 'rgb_magnetic_keyboard';
  if (has('键盘手托')) return 'walnut_wrist_rest';
  if (has('鼠标垫')) return 'esports_deskmat';
  if (has('听声辨位耳机')) return 'gaming_iem_mic';
  if (has('视频采集卡')) return 'hdmi_capture_card';
  if (has('摇杆帽与钢化膜')) return 'thumbgrip_screen_kit';
  if (has('耳机挂架')) return 'desk_headphone_hook';
  if (has('RGB像素屏幕')) return 'pixel_matrix_clock';
  if (has('原石') || has('星琼') || has('点券') || has('金币通行证')) return 'game_crystal_voucher';
  if (has('月卡') || has('Minecraft')) return 'voxel_cube_world';
  if (has('黑神话') || has('艾尔登') || has('博德') || has('双人成行') || has('无畏契约') || has('星露谷') || has('怪物猎人') || has('塞博朋克') || has('双影奇境') || has('哈迪斯') || has('饥荒') || has('大镖客') || has('空洞骑士') || has('女神异闻录') || has('泰拉瑞亚') || has('胡闹厨房') || has('泰坦陨落') || has('致命公司'))
    return 'game_box_art';

  // 游戏公仔
  if (has('赛博少女')) return 'cyber_scale_figure';
  if (has('粘土人')) return 'nendoroid_chibi';
  if (has('暗夜骑士潮流盲盒')) return 'blindbox_knight';
  if (has('星际战舰')) return 'levitating_starship';
  if (has('合金骨架机甲') || has('机甲少女')) return 'mecha_model_kit';
  if (has('蓝色小鸡')) return 'pixel_chick_keychain';
  if (has('壶哥亚历山大')) return 'jar_warrior_figurine';
  if (has('流沙双闪徽章立牌')) return 'glitter_acrylic_standee';
  if (has('呀哈哈')) return 'korok_leaf_plush';
  if (has('初音未来')) return 'twin_tail_sakura_fig';
  if (has('大鲨鱼抱枕')) return 'plush_shark_long';
  if (has('机械素体')) return 'articulated_action_fig';
  if (has('街机积木')) return 'retro_arcade_bricks';
  if (has('招财小黑猫')) return 'black_lucky_cat_fig';
  if (has('库洛米')) return 'kuromi_jester_plush';
  if (has('苦力怕')) return 'creeper_block_lamp';
  if (has('史莱姆')) return 'slime_squishies';
  if (has('手办展示柜')) return 'led_display_cabinet';
  if (has('伊布')) return 'eevee_plush_ears';
  if (has('水豚噜噜')) return 'capybara_orange_plush';
  if (has('小巫师搪胶')) return 'wizard_crystal_toy';
  if (has('红白机微型手柄')) return 'famicom_keychain';
  if (has('索隆三刀流')) return 'katana_statue_fx';
  if (has('微缩便利店冰柜')) return 'miniature_vending_fridge';
  if (has('招财摆手桌边小公仔')) return 'desk_edge_kitty';
  if (has('赛博朋克义体')) return 'neon_cyber_bust';
  if (has('棉花娃娃')) return 'cotton_doll_outfit';
  if (has('樱花树屋')) return 'sakura_treehouse_bricks';
  if (has('圣巢双人')) return 'hollow_mask_duo';
  if (has('成就奖杯')) return 'platinum_trophy';
  if (has('海豹汤圆')) return 'round_seal_plush';
  if (has('卡牌磁吸砖')) return 'magnetic_card_brick';
  if (has('柴犬')) return 'shiba_hoodie_blindbox';
  if (has('钥匙扣礼盒')) return 'silver_weapon_keychain';
  if (has('柯基')) return 'corgi_bread_cushion';
  if (has('音乐盒')) return 'steampunk_music_box';
  if (has('小企鹅硅胶')) return 'penguin_pat_lamp';
  if (has('徽章收藏绒布展示相框')) return 'pin_ita_frame';
  if (has('黑胶唱片风定制角色')) return 'vinyl_acrylic_holder';

  // 家具家居
  if (has('人体工学电脑椅')) return 'ergonomic_mesh_chair';
  if (has('白蜡木实木北欧风学习书桌')) return 'nordic_oak_desk';
  if (has('懒人豆袋沙发')) return 'corduroy_beanbag';
  if (has('客厅落地灯')) return 'pleated_floor_lamp';
  if (has('裸睡四件套') || has('大豆纤维') || has('床笠')) return 'folded_bedding_duvet';
  if (has('记忆棉护颈')) return 'contour_memory_pillow';
  if (has('C字形沙发边几')) return 'c_table_wheels';
  if (has('大地毯') || has('藤编垫')) return 'patterned_area_rug';
  if (has('全身穿衣镜')) return 'arched_floor_mirror';
  if (has('五层自由组合钢木')) return 'five_tier_bookshelf';
  if (has('直排沙发')) return 'three_seat_sofa';
  if (has('藤编床头小边柜')) return 'rattan_nightstand';
  if (has('双层窗帘')) return 'draped_curtains';
  if (has('折叠一秒变大餐桌')) return 'gateleg_folding_table';
  if (has('露营月亮椅')) return 'camping_moon_chair';
  if (has('显示器增高架')) return 'monitor_riser_shelf';
  if (has('飘窗坐垫')) return 'bay_window_cushion';
  if (has('超薄17cm玄关鞋柜')) return 'slim_shoe_cabinet';
  if (has('梳妆矮圆凳')) return 'velvet_vanity_stool';
  if (has('三层零食推车')) return 'rolling_utility_cart';
  if (has('树枝衣帽架')) return 'tree_coat_stand';
  if (has('四步折叠梯')) return 'folding_step_ladder';
  if (has('三角床头靠')) return 'triangular_wedge_pillow';
  if (has('茶几')) return 'round_glass_coffee_table';
  if (has('午睡办公室躺椅')) return 'recliner_cot_chair';
  if (has('和室椅')) return 'tatami_floor_chair';
  if (has('浴帘')) return 'shower_curtain_rod';
  if (has('洞洞板')) return 'wood_pegboard_wall';
  if (has('门底密封条')) return 'door_seal_strip';
  if (has('简易大容量衣柜')) return 'zip_fabric_wardrobe';
  if (has('沙发防滑巾')) return 'sofa_throw_blanket';
  if (has('装饰挂画')) return 'framed_abstract_art';
  if (has('花架阳台置物台')) return 'iron_plant_stand';
  if (has('壁挂小圆镜')) return 'wall_swing_mirror';

  // 美妆服饰
  if (has('防晒乳')) return 'sunscreen_tube';
  if (has('卸妆油')) return 'golden_cleansing_oil';
  if (has('唇釉')) return 'lip_gloss_wand';
  if (has('眼影盘')) return 'nine_pan_eyeshadow';
  if (has('腮红膏')) return 'blush_compact_open';
  if (has('定妆喷雾')) return 'setting_spray_mist';
  if (has('搓泥面膜罐') || has('唇膜罐')) return 'skincare_jar_scoop';
  if (has('连帽卫衣')) return 'heavyweight_hoodie';
  if (has('工装长裤')) return 'cargo_trousers';
  if (has('针织衫')) return 'mockneck_knitwear';
  if (has('鸭舌帽')) return 'washed_baseball_cap';
  if (has('裤腰带')) return 'leather_pin_belt';
  if (has('斜挎月牙包')) return 'crescent_crossbody';
  if (has('德训鞋')) return 'gat_trainer_sneaker';
  if (has('小丝巾')) return 'silk_neck_scarf';
  if (has('眼线笔')) return 'slim_eyeliner_pen';
  if (has('风衣')) return 'double_breasted_trench';
  if (has('羽绒服')) return 'puffer_down_jacket';
  if (has('堆堆袜')) return 'ribbed_crew_socks';
  if (has('冰丝袖套')) return 'uv_hat_sleeves';
  if (has('干发香氛')) return 'dry_shampoo_spray';
  if (has('牛仔裤')) return 'straight_denim_jeans';
  if (has('雪地短靴')) return 'shearling_snow_boots';
  if (has('鲨鱼抓夹')) return 'matte_claw_clips';
  if (has('双肩包')) return 'minimal_white_backpack';
  if (has('分装香水')) return 'perfume_atomizers';
  if (has('方框眼镜')) return 'titanium_eyeglasses';
  if (has('羊皮手套')) return 'leather_moto_gloves';

  // 数码轻奢
  if (has('黑胶蓝牙音响')) return 'vinyl_turntable';
  if (has('墨水阅读器')) return 'eink_ereader';
  if (has('氮化镓')) return 'gan_wall_charger';
  if (has('MagSafe磁吸三合一')) return 'magsafe_3in1_stand';
  if (has('莫比乌斯环情侣手链')) return 'mobius_silver_bracelets';
  if (has('大豆香薰蜡烛')) return 'black_glass_candle';
  if (has('无火香薰扩香瓶')) return 'reed_diffuser_bottle';
  if (has('铱金钢笔与墨水')) return 'fountain_pen_ink_box';
  if (has('圈铁有线监听耳塞')) return 'hifi_iem_braided';
  if (has('固态移动硬盘')) return 'portable_ssd_drive';
  if (has('双声道桌面HiFi蓝牙音箱')) return 'wood_bookshelf_speaker';
  if (has('米兰尼斯')) return 'milanese_loop_band';
  if (has('机械齿轮复古胸针')) return 'gear_astro_brooch';
  if (has('领夹高清降噪蓝牙录音麦克风')) return 'wireless_lavalier_mic';
  if (has('沐浴浴盐')) return 'bath_salts_oil_set';
  if (has('平板无线笔')) return 'magnetic_stylus_pen';
  if (has('植鞣革卡包')) return 'veg_leather_cardholder';
  if (has('入耳蓝牙豆')) return 'tws_charging_case';
  if (has('耳骨夹')) return 'star_zircon_earcuff';
  if (has('屏幕挂灯')) return 'monitor_light_bar';
  if (has('香薰超声波雾化器')) return 'waterless_diffuser';
  if (has('笔记本竖立支架')) return 'vertical_laptop_dock';
  if (has('方盘复古金色皮带')) return 'tank_square_watch';
  if (has('大吉岭茶与冷冽生姜')) return 'tea_perfume_flacon';
  if (has('直播自拍杆')) return 'selfie_ring_tripod';
  if (has('磁吸手机壳')) return 'magsafe_clear_case';

  return spec.motif;
}

function renderBrandStamp(shopName?: string, accent = '#18181b'): string {
  const clean = (shopName || '').trim();
  if (!clean) return '';
  const short = escapeXml(clean.slice(0, 7));
  return `<rect x="206" y="18" width="96" height="22" rx="11" fill="#18181b" fill-opacity="0.72"/>
          <text x="254" y="33" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#ffffff">${short}</text>`;
}

function renderStageBackdrop(spec: SvgArtSpec): string {
  const v = spec.idNum % 9;
  const { c1, c2, idNum } = spec;
  switch (v) {
    case 0:
      return `<circle cx="160" cy="146" r="102" fill="#ffffff" opacity="0.6"/>
              <ellipse cx="160" cy="238" rx="116" ry="22" fill="${c1}" opacity="0.1"/>`;
    case 1:
      return `<rect x="24" y="22" width="272" height="240" rx="30" fill="#ffffff" opacity="0.46"/>
              <rect x="0" y="212" width="320" height="108" fill="${c2}" opacity="0.16"/>`;
    case 2:
      return `<path d="M40 232 Q160 64 280 232 Z" fill="#ffffff" opacity="0.58"/>
              <line x1="20" y1="232" x2="300" y2="232" stroke="${c1}" stroke-opacity="0.2" stroke-width="2"/>`;
    case 3:
      return `<polygon points="0,0 198,0 106,320 0,320" fill="#ffffff" opacity="0.34"/>
              <circle cx="164" cy="148" r="88" fill="${c2}" opacity="0.14"/>`;
    case 4:
      return `<rect x="0" y="0" width="320" height="320" fill="url(#grid_${idNum})" opacity="0.32"/>
              <circle cx="160" cy="148" r="94" fill="#ffffff" opacity="0.7"/>`;
    case 5:
      return `<circle cx="82" cy="84" r="64" fill="#ffffff" opacity="0.5"/>
              <circle cx="238" cy="212" r="82" fill="${c2}" opacity="0.2"/>
              <circle cx="160" cy="148" r="78" fill="#ffffff" opacity="0.52"/>`;
    case 6:
      return `<rect x="34" y="54" width="252" height="196" rx="22" fill="#ffffff" opacity="0.5"/>
              <path d="M34 218 L286 218 L286 250 L34 250 Z" fill="${c1}" opacity="0.08"/>`;
    case 7:
      return `<path d="M0 106 Q160 44 320 106 L320 320 L0 320 Z" fill="#ffffff" opacity="0.34"/>
              <ellipse cx="160" cy="236" rx="108" ry="18" fill="${c1}" opacity="0.12"/>`;
    default:
      return `<circle cx="160" cy="146" r="106" fill="url(#rad_${idNum})"/>
              <ellipse cx="160" cy="240" rx="92" ry="13" fill="${c1}" opacity="0.13"/>`;
  }
}

function renderSpecificObject(kind: string, spec: SvgArtSpec): string {
  const { c1, c2 } = spec;
  const shiftY = ((spec.idNum % 3) - 1) * 2;
  const g = (inner: string) => `<g transform="translate(0,${shiftY})">${inner}</g>`;

  switch (kind) {
    // 美食生鲜
    case 'steak_skillet':
      return g(`
        <circle cx="160" cy="160" r="82" fill="#27272a"/><circle cx="160" cy="160" r="68" fill="#3f3f46"/>
        <rect x="234" y="150" width="52" height="18" rx="8" fill="#18181b"/>
        <path d="M108 148 C108 116 146 106 184 116 C214 124 220 162 204 188 C184 212 116 204 108 148 Z" fill="#7f1d1d"/>
        <line x1="126" y1="130" x2="196" y2="162" stroke="#450a0a" stroke-width="4" stroke-linecap="round"/>
        <line x1="122" y1="152" x2="188" y2="184" stroke="#450a0a" stroke-width="4" stroke-linecap="round"/>
        <rect x="148" y="138" width="22" height="18" rx="4" fill="#fde047" transform="rotate(-14 159 147)"/>
        <path d="M124 186 Q142 172 152 192" stroke="#22c55e" stroke-width="4" fill="none" stroke-linecap="round"/>
      `);
    case 'sliced_meat_tray':
      return g(`
        <rect x="64" y="98" width="192" height="128" rx="18" fill="#78350f"/>
        <rect x="74" y="108" width="172" height="108" rx="12" fill="#fef3c7"/>
        <ellipse cx="122" cy="146" rx="34" ry="20" fill="#dc2626" transform="rotate(-12 122 146)"/>
        <ellipse cx="162" cy="158" rx="34" ry="20" fill="#ef4444" transform="rotate(-12 162 158)"/>
        <ellipse cx="198" cy="168" rx="30" ry="18" fill="#dc2626" transform="rotate(-12 198 168)"/>
        <path d="M104 142 Q122 138 138 148 M146 154 Q164 150 178 160 M184 164 Q200 162 212 170" stroke="#fecaca" stroke-width="3" fill="none"/>
        <circle cx="96" cy="192" r="14" fill="${c2}"/>
      `);
    case 'noodle_soup_bowl':
      return g(`
        <path d="M114 78 Q122 60 112 48 M160 72 Q170 54 160 42 M206 78 Q214 60 204 48" stroke="${c2}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.65"/>
        <ellipse cx="160" cy="126" rx="92" ry="24" fill="#ffffff" stroke="${c1}" stroke-width="5"/>
        <path d="M68 126 C72 204 108 234 160 234 C212 234 248 204 252 126 Z" fill="${c1}"/>
        <ellipse cx="160" cy="126" rx="78" ry="17" fill="${c2}"/>
        <path d="M108 126 Q140 116 176 128 Q204 136 218 122" stroke="#fef3c7" stroke-width="6" fill="none" stroke-linecap="round"/>
        <ellipse cx="130" cy="122" rx="15" ry="10" fill="#ffffff"/><circle cx="130" cy="122" r="6" fill="#f59e0b"/>
        <circle cx="192" cy="124" r="11" fill="#fca5a5"/>
        <line x1="176" y1="74" x2="256" y2="108" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
      `);
    case 'hotpot_pan':
      return g(`
        <rect x="74" y="122" width="172" height="106" rx="24" fill="${c1}"/>
        <rect x="86" y="132" width="148" height="86" rx="16" fill="#ef4444"/>
        <rect x="102" y="146" width="44" height="32" rx="6" fill="#fca5a5"/>
        <rect x="156" y="144" width="58" height="22" rx="8" fill="#fde047"/>
        <circle cx="130" cy="196" r="14" fill="#fb923c"/><circle cx="182" cy="194" r="16" fill="#fef3c7"/>
        <path d="M110 100 Q120 82 110 68 M160 94 Q170 76 160 62 M210 100 Q220 82 210 68" stroke="#fb7185" stroke-width="4" fill="none" stroke-linecap="round"/>
      `);
    case 'sukiyaki_pot':
      return g(`
        <ellipse cx="160" cy="176" rx="88" ry="48" fill="#18181b"/>
        <ellipse cx="160" cy="166" rx="76" ry="38" fill="#92400e"/>
        <rect x="108" y="146" width="38" height="24" rx="6" fill="#fef3c7"/>
        <ellipse cx="176" cy="158" rx="30" ry="18" fill="#ef4444"/>
        <circle cx="156" cy="186" r="16" fill="#16a34a"/>
        <rect x="54" y="162" width="18" height="20" rx="6" fill="#3f3f46"/>
        <rect x="248" y="162" width="18" height="20" rx="6" fill="#3f3f46"/>
      `);
    case 'poke_bowl':
      return g(`
        <circle cx="160" cy="156" r="82" fill="#0f766e"/><circle cx="160" cy="156" r="70" fill="#ffffff"/>
        <path d="M160 88 A68 68 0 0 1 226 156 L160 156 Z" fill="#fb7185"/>
        <path d="M94 156 A68 68 0 0 1 160 88 L160 156 Z" fill="#4ade80"/>
        <path d="M104 166 A64 64 0 0 0 218 166 Z" fill="#fde68a"/>
        <circle cx="160" cy="156" r="16" fill="#f59e0b"/>
      `);
    case 'croissant_plate':
      return g(`
        <ellipse cx="160" cy="212" rx="94" ry="20" fill="#ffffff" stroke="${c1}" stroke-opacity="0.25" stroke-width="3"/>
        <path d="M78 176 C92 120 132 106 160 106 C188 106 228 120 242 176 C222 192 204 178 190 166 C172 178 148 178 130 166 C116 178 98 192 78 176 Z" fill="#d97706"/>
        <path d="M118 118 Q132 146 122 168 M160 108 Q160 144 160 172 M202 118 Q188 146 198 168" stroke="#92400e" stroke-width="4" fill="none"/>
      `);
    case 'bamboo_steamer':
      return g(`
        <ellipse cx="160" cy="196" rx="86" ry="26" fill="#b45309"/>
        <rect x="74" y="138" width="172" height="58" fill="#d97706"/>
        <ellipse cx="160" cy="138" rx="86" ry="26" fill="#fef3c7" stroke="#b45309" stroke-width="5"/>
        <circle cx="128" cy="136" r="18" fill="#ffffff"/><circle cx="128" cy="136" r="7" fill="#f97316"/>
        <circle cx="176" cy="132" r="18" fill="#ffffff"/><circle cx="176" cy="132" r="7" fill="#fb7185"/>
        <circle cx="154" cy="152" r="17" fill="#ffffff"/><circle cx="154" cy="152" r="6" fill="#22c55e"/>
      `);
    case 'shengjian_pan':
      return g(`
        <circle cx="160" cy="160" r="82" fill="#27272a"/><circle cx="160" cy="160" r="70" fill="#44403c"/>
        <circle cx="134" cy="138" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>
        <circle cx="186" cy="138" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>
        <circle cx="134" cy="186" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>
        <circle cx="186" cy="186" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>
        <circle cx="134" cy="134" r="4" fill="#16a34a"/><circle cx="186" cy="134" r="4" fill="#18181b"/>
        <circle cx="134" cy="182" r="4" fill="#18181b"/><circle cx="186" cy="182" r="4" fill="#16a34a"/>
      `);
    case 'baguette_board':
      return g(`
        <rect x="76" y="138" width="168" height="84" rx="14" fill="#92400e"/>
        <rect x="82" y="114" width="156" height="44" rx="22" fill="#d97706" transform="rotate(-14 160 136)"/>
        <line x1="116" y1="126" x2="132" y2="146" stroke="#fef3c7" stroke-width="4" stroke-linecap="round"/>
        <line x1="152" y1="118" x2="168" y2="138" stroke="#fef3c7" stroke-width="4" stroke-linecap="round"/>
        <line x1="188" y1="110" x2="204" y2="130" stroke="#fef3c7" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="142" cy="190" rx="26" ry="16" fill="#fef3c7" stroke="#b45309" stroke-width="4"/>
        <ellipse cx="192" cy="190" rx="26" ry="16" fill="#fef3c7" stroke="#b45309" stroke-width="4"/>
      `);
    case 'pretzel_roll':
      return g(`
        <path d="M96 154 C84 114 128 90 156 126 C184 90 228 114 216 154 C206 188 110 188 96 154 Z" fill="none" stroke="#78350f" stroke-width="16" stroke-linecap="round"/>
        <circle cx="132" cy="122" r="3" fill="#ffffff"/><circle cx="186" cy="124" r="3" fill="#ffffff"/><circle cx="158" cy="166" r="3" fill="#ffffff"/>
        <circle cx="188" cy="196" r="32" fill="#d97706"/>
        <path d="M188 196 m-20,0 a20,20 0 1,0 40,0 a12,12 0 1,1 -24,0" stroke="#fffbeb" stroke-width="6" fill="none" stroke-linecap="round"/>
      `);
    case 'strawberry_basket':
      return g(`
        <path d="M84 166 L236 166 L216 226 L104 226 Z" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>
        <path d="M108 134 C108 112 146 112 146 134 C146 162 127 176 127 176 C127 176 108 162 108 134 Z" fill="#e11d48"/>
        <path d="M148 118 C148 96 188 96 188 118 C188 148 168 166 168 166 C168 166 148 148 148 118 Z" fill="#f43f5e"/>
        <path d="M178 138 C178 118 214 118 214 138 C214 164 196 178 196 178 C196 178 178 164 178 138 Z" fill="#be123c"/>
        <path d="M116 112 L138 112 L127 122 Z M156 96 L180 96 L168 106 Z M185 116 L207 116 L196 126 Z" fill="#16a34a"/>
      `);
    case 'cherry_cluster':
      return g(`
        <path d="M164 78 Q128 112 122 152 M164 78 Q188 118 194 156" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M162 78 Q194 64 210 82 Q186 98 162 78 Z" fill="#22c55e"/>
        <circle cx="122" cy="180" r="38" fill="#881337"/>
        <circle cx="194" cy="184" r="36" fill="#9f1239"/>
        <ellipse cx="108" cy="166" rx="8" ry="12" fill="#fda4af" opacity="0.55" transform="rotate(-24 108 166)"/>
        <ellipse cx="182" cy="170" rx="7" ry="11" fill="#fda4af" opacity="0.55" transform="rotate(-24 182 170)"/>
      `);
    case 'mango_halves':
      return g(`
        <path d="M98 146 C98 96 166 88 200 120 C224 142 204 196 154 202 C112 206 98 180 98 146 Z" fill="#f59e0b"/>
        <path d="M106 124 C132 102 184 102 202 128" stroke="#ef4444" stroke-width="14" stroke-linecap="round" opacity="0.65" fill="none"/>
        <ellipse cx="186" cy="184" rx="46" ry="30" fill="#fde047" stroke="#d97706" stroke-width="4" transform="rotate(-14 186 184)"/>
        <line x1="164" y1="172" x2="206" y2="196" stroke="#f59e0b" stroke-width="2"/><line x1="176" y1="162" x2="196" y2="206" stroke="#f59e0b" stroke-width="2"/>
      `);
    case 'grape_cluster':
      return g(`
        <path d="M160 72 L160 98 M160 80 Q188 70 198 86 Q178 98 160 80 Z" stroke="#15803d" stroke-width="5" fill="#22c55e" stroke-linecap="round"/>
        <circle cx="136" cy="122" r="20" fill="#84cc16"/><circle cx="164" cy="120" r="20" fill="#a3e635"/><circle cx="190" cy="126" r="20" fill="#84cc16"/>
        <circle cx="144" cy="152" r="20" fill="#a3e635"/><circle cx="174" cy="152" r="20" fill="#84cc16"/>
        <circle cx="158" cy="182" r="20" fill="#a3e635"/><circle cx="160" cy="208" r="18" fill="#84cc16"/>
      `);
    case 'blueberry_punnet':
      return g(`
        <rect x="82" y="138" width="156" height="86" rx="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="4"/>
        <circle cx="122" cy="128" r="20" fill="#312e81"/><circle cx="158" cy="122" r="22" fill="#3730a3"/><circle cx="194" cy="130" r="20" fill="#312e81"/>
        <circle cx="138" cy="152" r="20" fill="#4338ca"/><circle cx="178" cy="152" r="20" fill="#3730a3"/>
        <circle cx="158" cy="120" r="6" fill="#818cf8" opacity="0.65"/>
      `);
    case 'apple_cut':
      return g(`
        <circle cx="138" cy="154" r="46" fill="#dc2626"/>
        <path d="M138 108 Q144 84 162 88" stroke="#78350f" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="192" cy="176" r="38" fill="#fef3c7" stroke="#dc2626" stroke-width="6"/>
        <circle cx="192" cy="176" r="10" fill="#f59e0b" opacity="0.6"/>
      `);
    case 'lasagna_dish':
      return g(`
        <rect x="74" y="114" width="172" height="108" rx="18" fill="#ffffff" stroke="#b91c1c" stroke-width="5"/>
        <rect x="88" y="128" width="144" height="80" rx="10" fill="#f59e0b"/>
        <ellipse cx="132" cy="162" rx="28" ry="18" fill="#fef08a"/>
        <ellipse cx="186" cy="172" rx="28" ry="18" fill="#dc2626" opacity="0.75"/>
      `);
    case 'onigiri_nori':
      return g(`
        <path d="M160 88 C196 88 228 168 218 206 C208 224 112 224 102 206 C92 168 124 88 160 88 Z" fill="#581c87"/>
        <rect x="122" y="168" width="76" height="54" rx="8" fill="#18181b"/>
        <circle cx="150" cy="132" r="6" fill="#fbbf24"/><circle cx="170" cy="144" r="5" fill="#fbbf24"/>
      `);
    case 'unagi_lacquer':
      return g(`
        <rect x="68" y="96" width="184" height="128" rx="16" fill="#18181b"/>
        <rect x="80" y="108" width="160" height="104" rx="10" fill="#fffaf0"/>
        <path d="M92 132 L228 124 L222 188 L98 196 Z" fill="#7c2d12"/>
        <line x1="122" y1="128" x2="122" y2="192" stroke="#451a03" stroke-width="4"/>
        <line x1="160" y1="126" x2="160" y2="190" stroke="#451a03" stroke-width="4"/>
        <line x1="196" y1="124" x2="196" y2="188" stroke="#451a03" stroke-width="4"/>
      `);
    case 'meatball_skewer':
      return g(`
        <rect x="82" y="92" width="44" height="128" rx="12" fill="#84cc16"/>
        <rect x="92" y="102" width="24" height="92" rx="6" fill="#fda4af"/>
        <line x1="158" y1="88" x2="226" y2="218" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
        <circle cx="172" cy="116" r="20" fill="#991b1b"/><circle cx="192" cy="152" r="20" fill="#b91c1c"/><circle cx="212" cy="188" r="20" fill="#991b1b"/>
      `);
    case 'pasta_swirl':
      return g(`
        <circle cx="160" cy="160" r="80" fill="#ffffff" stroke="${c1}" stroke-width="4"/>
        <ellipse cx="160" cy="160" rx="52" ry="42" fill="#fde047"/>
        <path d="M126 154 Q160 124 194 154 Q160 184 126 154" stroke="#15803d" stroke-width="6" fill="none"/>
        <rect x="140" y="138" width="42" height="18" rx="6" fill="#d97706"/>
      `);
    case 'rice_sack':
      return g(`
        <path d="M112 88 L208 88 L192 108 L220 226 L100 226 L128 108 Z" fill="#fef3c7" stroke="#92400e" stroke-width="4"/>
        <rect x="122" y="142" width="76" height="54" rx="10" fill="#15803d"/>
        <ellipse cx="160" cy="168" rx="18" ry="10" fill="#ffffff"/>
      `);
    case 'egg_carton':
      return g(`
        <rect x="74" y="128" width="172" height="88" rx="16" fill="#d6d3d1" stroke="#78716c" stroke-width="4"/>
        <ellipse cx="116" cy="142" rx="20" ry="26" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
        <ellipse cx="160" cy="142" rx="20" ry="26" fill="#fffbeb" stroke="#d97706" stroke-width="3"/>
        <ellipse cx="204" cy="142" rx="20" ry="26" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
        <circle cx="160" cy="190" r="14" fill="#f97316"/>
      `);
    case 'scallop_shell':
      return g(`
        <path d="M88 158 C88 102 232 102 232 158 L194 214 L126 214 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="4"/>
        <circle cx="160" cy="154" r="32" fill="#fff7ed"/>
        <circle cx="160" cy="154" r="16" fill="#f59e0b"/>
      `);
    case 'milk_toast':
      return g(`
        <path d="M92 126 C92 92 228 92 228 126 L216 220 L104 220 Z" fill="#b45309"/>
        <path d="M104 130 C104 104 216 104 216 130 L206 208 L114 208 Z" fill="#fffbeb"/>
        <rect x="132" y="144" width="56" height="44" rx="6" fill="#fde047" opacity="0.65"/>
      `);
    case 'risotto_bowl':
      return g(`
        <ellipse cx="160" cy="160" rx="84" ry="58" fill="#ffffff" stroke="#44403c" stroke-width="5"/>
        <ellipse cx="160" cy="160" rx="62" ry="40" fill="#fef3c7"/>
        <circle cx="142" cy="152" r="10" fill="#44403c"/><circle cx="176" cy="166" r="10" fill="#57534e"/><circle cx="162" cy="144" r="8" fill="#78716c"/>
      `);
    case 'bagel_lox':
      return g(`
        <circle cx="160" cy="160" r="66" fill="#b45309"/>
        <circle cx="160" cy="160" r="24" fill="#fffbeb"/>
        <path d="M112 146 Q160 110 208 146" stroke="#fb7185" stroke-width="14" fill="none" stroke-linecap="round"/>
      `);
    case 'crayfish_box':
      return g(`
        <rect x="74" y="110" width="172" height="114" rx="18" fill="#cbd5e1" stroke="#475569" stroke-width="4"/>
        <path d="M106 164 C106 130 154 130 154 164 C154 184 128 194 116 184" stroke="#ea580c" stroke-width="16" fill="none" stroke-linecap="round"/>
        <path d="M172 168 C172 134 216 134 216 168 C216 188 190 198 178 188" stroke="#dc2626" stroke-width="16" fill="none" stroke-linecap="round"/>
      `);
    case 'salad_bowl':
      return g(`
        <rect x="76" y="106" width="168" height="118" rx="24" fill="#ecfdf5" stroke="#16a34a" stroke-width="4"/>
        <circle cx="132" cy="154" r="28" fill="#22c55e"/><circle cx="182" cy="152" r="28" fill="#4ade80"/>
        <circle cx="158" cy="176" r="24" fill="#15803d"/><circle cx="156" cy="140" r="10" fill="#ef4444"/>
      `);
    case 'fitness_bento':
      return g(`
        <rect x="68" y="102" width="184" height="122" rx="20" fill="#047857"/>
        <rect x="80" y="114" width="76" height="98" rx="10" fill="#fffbeb"/>
        <rect x="164" y="114" width="76" height="44" rx="10" fill="#fef3c7"/>
        <rect x="164" y="166" width="76" height="46" rx="10" fill="#dcfce7"/>
        <ellipse cx="118" cy="162" rx="24" ry="34" fill="#d97706"/>
      `);
    case 'wonton_spoon':
      return g(`
        <ellipse cx="160" cy="166" rx="82" ry="52" fill="#f0fdf4" stroke="#15803d" stroke-width="5"/>
        <circle cx="134" cy="156" r="22" fill="#fffbeb" stroke="#d97706" stroke-width="3"/>
        <circle cx="186" cy="168" r="22" fill="#fffbeb" stroke="#d97706" stroke-width="3"/>
        <circle cx="158" cy="136" r="18" fill="#fffbeb" stroke="#d97706" stroke-width="3"/>
      `);
    case 'olive_oil_bottle':
      return g(`
        <rect x="148" y="54" width="24" height="46" rx="4" fill="#78350f"/>
        <rect x="122" y="96" width="76" height="148" rx="16" fill="#3f6212"/>
        <rect x="130" y="128" width="60" height="72" rx="6" fill="#fefce8"/>
        <circle cx="160" cy="160" r="16" fill="#84cc16"/>
      `);

    // 零食夜宵
    case 'chips_canister':
      return g(`
        <rect x="108" y="72" width="104" height="172" rx="16" fill="${c1}"/>
        <ellipse cx="160" cy="76" rx="52" ry="12" fill="#ffffff" stroke="${c2}" stroke-width="3"/>
        <path d="M124 148 Q160 124 196 148 Q160 172 124 148 Z" fill="#fde047" stroke="#ca8a04" stroke-width="4"/>
        <path d="M128 184 Q160 162 192 184" stroke="${c2}" stroke-width="5" fill="none"/>
      `);
    case 'cracker_tin':
      return g(`
        <rect x="78" y="94" width="164" height="132" rx="18" fill="#27272a"/>
        <rect x="92" y="108" width="136" height="104" rx="10" fill="#fef3c7"/>
        <rect x="112" y="126" width="44" height="44" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
        <rect x="164" y="138" width="44" height="44" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
      `);
    case 'jerky_pouch':
      return g(`
        <rect x="92" y="78" width="136" height="166" rx="16" fill="#fff7ed" stroke="${c1}" stroke-width="5"/>
        <rect x="106" y="116" width="108" height="84" rx="12" fill="#fee2e2"/>
        <rect x="118" y="132" width="46" height="46" rx="8" fill="#9a3412" transform="rotate(-10 141 155)"/>
        <rect x="156" y="138" width="44" height="44" rx="8" fill="#c2410c" transform="rotate(10 178 160)"/>
      `);
    case 'truffle_box':
      return g(`
        <rect x="84" y="94" width="152" height="134" rx="14" fill="#451a03" stroke="#f59e0b" stroke-width="4"/>
        <circle cx="126" cy="140" r="20" fill="#78350f"/><circle cx="194" cy="140" r="20" fill="#78350f"/>
        <circle cx="126" cy="184" r="20" fill="#78350f"/><circle cx="194" cy="184" r="20" fill="#78350f"/>
        <circle cx="160" cy="162" r="20" fill="#92400e"/>
      `);
    case 'konjac_spicy':
      return g(`
        <rect x="98" y="74" width="124" height="170" rx="16" fill="#dc2626"/>
        <rect x="114" y="106" width="92" height="106" rx="12" fill="#fffbeb"/>
        <path d="M126 144 Q160 124 194 144 M126 168 Q160 148 194 168" stroke="#f97316" stroke-width="8" fill="none" stroke-linecap="round"/>
      `);
    case 'nut_mix_jar':
      return g(`
        <rect x="108" y="88" width="104" height="154" rx="22" fill="#ffffff" fill-opacity="0.9" stroke="#92400e" stroke-width="5"/>
        <rect x="118" y="70" width="84" height="22" rx="8" fill="#f59e0b"/>
        <ellipse cx="142" cy="152" rx="18" ry="12" fill="#d97706"/><circle cx="176" cy="166" r="14" fill="#e11d48"/><ellipse cx="152" cy="196" rx="20" ry="12" fill="#b45309"/>
      `);
    case 'rice_crust_pack':
      return g(`
        <rect x="88" y="84" width="144" height="152" rx="20" fill="#f59e0b"/>
        <polygon points="124,142 172,118 196,178 134,198" fill="#fde047" stroke="#d97706" stroke-width="4"/>
      `);
    case 'lava_cake':
      return g(`
        <ellipse cx="160" cy="210" rx="84" ry="16" fill="#ffffff" stroke="#ca8a04" stroke-width="3"/>
        <path d="M104 196 L116 122 L204 122 L216 196 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="4"/>
        <path d="M132 122 C132 152 178 164 166 122" fill="#f59e0b"/>
      `);
    case 'fruit_gummy_jar':
      return g(`
        <rect x="104" y="84" width="112" height="156" rx="20" fill="#f0fdfa" stroke="#0d9488" stroke-width="4"/>
        <rect x="120" y="122" width="32" height="32" rx="8" fill="#f59e0b"/><rect x="166" y="132" width="32" height="32" rx="8" fill="#84cc16"/>
        <rect x="138" y="168" width="32" height="32" rx="8" fill="#fb7185"/>
      `);
    case 'spicy_cup_noodle':
      return g(`
        <path d="M102 104 L218 104 L198 228 L122 228 Z" fill="#18181b"/>
        <rect x="108" y="138" width="104" height="44" fill="#dc2626"/>
        <ellipse cx="160" cy="104" rx="58" ry="14" fill="#f97316"/>
        <path d="M148 80 Q160 62 172 80" stroke="#ef4444" stroke-width="5" fill="none"/>
      `);
    case 'pecan_dish':
      return g(`
        <ellipse cx="160" cy="176" rx="86" ry="44" fill="#fef3c7" stroke="#78350f" stroke-width="5"/>
        <ellipse cx="140" cy="166" rx="22" ry="15" fill="#92400e"/><ellipse cx="182" cy="174" rx="22" ry="15" fill="#78350f"/>
        <ellipse cx="160" cy="146" rx="20" ry="14" fill="#b45309"/>
      `);
    case 'daifuku_halved':
      return g(`
        <circle cx="160" cy="164" r="64" fill="#ffffff" stroke="#15803d" stroke-width="4"/>
        <circle cx="160" cy="164" r="46" fill="#4ade80"/>
        <circle cx="160" cy="168" r="24" fill="#e11d48"/>
      `);
    case 'squid_shreds':
      return g(`
        <rect x="90" y="80" width="140" height="162" rx="16" fill="#fff7ed" stroke="#0284c7" stroke-width="5"/>
        <path d="M118 134 C142 122 174 156 198 138 M116 158 C144 148 172 182 200 162 M122 182 C146 172 174 202 194 186" stroke="#c2410c" stroke-width="7" fill="none" stroke-linecap="round"/>
      `);
    case 'claw_jar':
      return g(`
        <rect x="108" y="88" width="104" height="152" rx="20" fill="#fefce8" stroke="#16a34a" stroke-width="4"/>
        <rect x="122" y="70" width="76" height="22" rx="6" fill="#16a34a"/>
        <circle cx="144" cy="154" r="22" fill="#facc15"/><circle cx="176" cy="184" r="18" fill="#fca5a5"/>
      `);
    case 'granola_bowl':
      return g(`
        <path d="M80 144 C80 212 114 232 160 232 C206 232 240 212 240 144 Z" fill="#fdf2f8" stroke="#be185d" stroke-width="5"/>
        <ellipse cx="160" cy="144" rx="76" ry="20" fill="#ffffff"/>
        <circle cx="136" cy="140" r="12" fill="#f59e0b"/><circle cx="176" cy="144" r="11" fill="#e11d48"/><circle cx="158" cy="134" r="10" fill="#fde68a"/>
      `);
    case 'jelly_cup':
      return g(`
        <path d="M110 104 L210 104 L194 224 L126 224 Z" fill="#ffe4e6" stroke="#e11d48" stroke-width="4"/>
        <ellipse cx="160" cy="104" rx="50" ry="12" fill="#fda4af"/>
        <rect x="136" y="142" width="26" height="26" rx="6" fill="#fb7185"/><rect x="162" y="166" width="24" height="24" rx="6" fill="#f43f5e"/>
      `);
    case 'lollipop_jar':
      return g(`
        <rect x="102" y="114" width="116" height="126" rx="18" fill="#fffbeb" stroke="#78350f" stroke-width="4"/>
        <circle cx="134" cy="100" r="22" fill="#78350f"/><line x1="134" y1="122" x2="134" y2="178" stroke="#ffffff" stroke-width="5"/>
        <circle cx="182" cy="96" r="22" fill="#d97706"/><line x1="182" y1="118" x2="182" y2="178" stroke="#ffffff" stroke-width="5"/>
      `);
    case 'beef_jerky_board':
      return g(`
        <rect x="76" y="106" width="168" height="114" rx="14" fill="#ffedd5" stroke="#7c2d12" stroke-width="5"/>
        <rect x="98" y="124" width="124" height="20" rx="6" fill="#7c2d12"/>
        <rect x="104" y="154" width="112" height="20" rx="6" fill="#991b1b"/>
        <rect x="98" y="184" width="124" height="20" rx="6" fill="#7c2d12"/>
      `);
    case 'cookie_round_tin':
      return g(`
        <circle cx="160" cy="160" r="76" fill="#1e3a8a" stroke="#fbbf24" stroke-width="6"/>
        <circle cx="136" cy="144" r="22" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
        <circle cx="184" cy="144" r="22" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
        <circle cx="160" cy="184" r="22" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
      `);
    case 'broadbean_bag':
      return g(`
        <rect x="96" y="80" width="128" height="162" rx="18" fill="#fff7ed" stroke="#ea580c" stroke-width="5"/>
        <ellipse cx="142" cy="152" rx="22" ry="14" fill="#d97706" transform="rotate(-24 142 152)"/>
        <ellipse cx="180" cy="176" rx="22" ry="14" fill="#f59e0b" transform="rotate(20 180 176)"/>
      `);
    case 'spicy_bamboo_jar':
      return g(`
        <rect x="104" y="88" width="112" height="152" rx="20" fill="#fef2f2" stroke="#dc2626" stroke-width="5"/>
        <circle cx="160" cy="164" r="32" fill="#fef3c7" stroke="#991b1b" stroke-width="4"/>
        <circle cx="146" cy="158" r="5" fill="#991b1b"/><circle cx="174" cy="158" r="5" fill="#991b1b"/><circle cx="160" cy="176" r="5" fill="#991b1b"/>
      `);
    case 'wafer_bars':
      return g(`
        <rect x="84" y="132" width="152" height="32" rx="6" fill="#7c2d12" transform="rotate(-15 160 148)"/>
        <rect x="84" y="170" width="152" height="32" rx="6" fill="#9a3412" transform="rotate(-15 160 186)"/>
        <line x1="100" y1="150" x2="220" y2="120" stroke="#fde68a" stroke-width="4"/>
      `);
    case 'bubble_waffle':
      return g(`
        <ellipse cx="160" cy="160" rx="74" ry="74" fill="#fbbf24" stroke="#b45309" stroke-width="5"/>
        <circle cx="136" cy="136" r="12" fill="#f59e0b"/><circle cx="164" cy="130" r="12" fill="#f59e0b"/><circle cx="188" cy="144" r="12" fill="#f59e0b"/>
        <circle cx="134" cy="166" r="12" fill="#f59e0b"/><circle cx="160" cy="162" r="12" fill="#f59e0b"/><circle cx="186" cy="174" r="12" fill="#f59e0b"/>
        <circle cx="152" cy="192" r="12" fill="#f59e0b"/>
      `);
    case 'durian_chunks':
      return g(`
        <rect x="84" y="106" width="152" height="114" rx="18" fill="#fefce8" stroke="#ca8a04" stroke-width="5"/>
        <path d="M108 178 C110 138 150 126 166 164 Z" fill="#fde047"/>
        <path d="M162 184 C164 140 206 132 218 172 Z" fill="#facc15"/>
      `);
    case 'corn_puff_sticks':
      return g(`
        <rect x="92" y="84" width="136" height="152" rx="18" fill="#fffbeb" stroke="#d97706" stroke-width="5"/>
        <rect x="118" y="114" width="18" height="92" rx="9" fill="#f59e0b" transform="rotate(-12 127 160)"/>
        <rect x="152" y="110" width="18" height="96" rx="9" fill="#fbbf24"/>
        <rect x="184" y="116" width="18" height="90" rx="9" fill="#f59e0b" transform="rotate(12 193 160)"/>
      `);
    case 'egg_tart_pair':
      return g(`
        <path d="M90 148 L156 148 L144 196 L102 196 Z" fill="#d97706"/>
        <ellipse cx="123" cy="148" rx="33" ry="12" fill="#fde047"/>
        <path d="M164 166 L230 166 L218 214 L176 214 Z" fill="#b45309"/>
        <ellipse cx="197" cy="166" rx="33" ry="12" fill="#facc15"/>
      `);
    case 'nori_rice_cracker':
      return g(`
        <circle cx="140" cy="156" r="46" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>
        <rect x="116" y="140" width="48" height="58" rx="6" fill="#14532d"/>
        <circle cx="188" cy="176" r="42" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>
        <rect x="166" y="160" width="44" height="54" rx="6" fill="#14532d"/>
      `);
    case 'honey_almonds':
      return g(`
        <ellipse cx="136" cy="154" rx="22" ry="14" fill="#b45309" transform="rotate(-24 136 154)"/>
        <ellipse cx="182" cy="148" rx="22" ry="14" fill="#d97706" transform="rotate(20 182 148)"/>
        <ellipse cx="158" cy="188" rx="24" ry="15" fill="#92400e"/>
        <path d="M196 86 L168 124" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
      `);
    case 'dorayaki_stack':
      return g(`
        <ellipse cx="160" cy="196" rx="66" ry="22" fill="#b45309"/>
        <ellipse cx="160" cy="184" rx="60" ry="12" fill="#7c2d12"/>
        <ellipse cx="160" cy="172" rx="66" ry="22" fill="#d97706"/>
        <ellipse cx="160" cy="144" rx="64" ry="22" fill="#d97706"/>
      `);
    case 'coffee_candy_tin':
      return g(`
        <circle cx="160" cy="160" r="68" fill="#451a03" stroke="#d97706" stroke-width="5"/>
        <ellipse cx="142" cy="150" rx="16" ry="22" fill="#92400e"/>
        <ellipse cx="182" cy="166" rx="16" ry="22" fill="#78350f"/>
      `);
    case 'choco_beans_pack':
      return g(`
        <circle cx="128" cy="152" r="20" fill="#ef4444"/><circle cx="168" cy="136" r="20" fill="#3b82f6"/>
        <circle cx="196" cy="168" r="20" fill="#facc15"/><circle cx="148" cy="188" r="20" fill="#22c55e"/>
      `);
    case 'nougat_bars':
      return g(`
        <rect x="86" y="130" width="148" height="34" rx="8" fill="#fffbeb" stroke="#be185d" stroke-width="3" transform="rotate(-12 160 147)"/>
        <rect x="86" y="172" width="148" height="34" rx="8" fill="#fdf2f8" stroke="#be185d" stroke-width="3" transform="rotate(8 160 189)"/>
        <circle cx="132" cy="148" r="5" fill="#fb7185"/><circle cx="176" cy="142" r="6" fill="#d97706"/>
      `);
    case 'seaweed_canister':
      return g(`
        <rect x="110" y="84" width="100" height="152" rx="16" fill="#166534"/>
        <rect x="124" y="116" width="72" height="84" rx="10" fill="#dcfce7"/>
        <rect x="136" y="132" width="48" height="52" rx="4" fill="#14532d"/>
      `);
    case 'sausage_skewer':
      return g(`
        <line x1="90" y1="208" x2="224" y2="108" stroke="#92400e" stroke-width="5"/>
        <rect x="116" y="132" width="88" height="34" rx="16" fill="#b45309" transform="rotate(-36 160 149)"/>
        <circle cx="148" cy="154" r="4" fill="#fde047"/><circle cx="172" cy="140" r="4" fill="#fde047"/>
      `);
    case 'hawthorn_balls':
      return g(`
        <circle cx="132" cy="144" r="26" fill="#fff1f2" stroke="#4338ca" stroke-width="3"/>
        <circle cx="186" cy="152" r="26" fill="#fff1f2" stroke="#4338ca" stroke-width="3"/>
        <circle cx="158" cy="188" r="26" fill="#e11d48"/>
      `);
    case 'ladyfinger_box':
      return g(`
        <rect x="88" y="96" width="144" height="132" rx="16" fill="#f5f5f4" stroke="#78350f" stroke-width="4"/>
        <rect x="110" y="120" width="22" height="84" rx="11" fill="#d97706"/>
        <rect x="148" y="120" width="22" height="84" rx="11" fill="#92400e"/>
        <rect x="186" y="120" width="22" height="84" rx="11" fill="#d97706"/>
      `);
    case 'sweet_potato_strips':
      return g(`
        <rect x="106" y="114" width="22" height="106" rx="10" fill="#d97706" transform="rotate(-14 117 167)"/>
        <rect x="148" y="106" width="22" height="114" rx="10" fill="#b45309"/>
        <rect x="190" y="114" width="22" height="106" rx="10" fill="#ea580c" transform="rotate(14 201 167)"/>
      `);
    case 'duck_neck_tub':
      return g(`
        <path d="M92 110 L228 110 L212 224 L108 224 Z" fill="#991b1b"/>
        <rect x="86" y="96" width="148" height="24" rx="10" fill="#dc2626"/>
        <circle cx="160" cy="166" r="26" fill="#fef3c7"/>
      `);

    // 日用必需 & 生活杂物
    case 'laundry_pods_tub':
      return g(`
        <rect x="88" y="106" width="144" height="118" rx="20" fill="#0284c7"/>
        <rect x="84" y="90" width="152" height="24" rx="10" fill="#38bdf8"/>
        <circle cx="140" cy="166" r="22" fill="#e0f2fe"/><circle cx="180" cy="166" r="22" fill="#7dd3fc"/>
      `);
    case 'toilet_paper_rolls':
      return g(`
        <ellipse cx="128" cy="144" rx="34" ry="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
        <rect x="94" y="144" width="68" height="68" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
        <ellipse cx="192" cy="156" rx="34" ry="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
        <rect x="158" y="156" width="68" height="68" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
        <ellipse cx="128" cy="144" rx="10" ry="4" fill="#94a3b8"/>
        <ellipse cx="192" cy="156" rx="10" ry="4" fill="#94a3b8"/>
      `);
    case 'wipes_pack':
      return g(`
        <rect x="78" y="124" width="164" height="92" rx="18" fill="${c1}"/>
        <rect x="122" y="110" width="76" height="24" rx="8" fill="#ffffff" stroke="${c2}" stroke-width="4"/>
        <text x="160" y="182" text-anchor="middle" font-size="22" font-weight="800" fill="#ffffff">75%</text>
      `);
    case 'pump_dispenser':
      return g(`
        <rect x="112" y="104" width="96" height="136" rx="22" fill="${c1}"/>
        <path d="M160 104 L160 76 L192 76" stroke="${c2}" stroke-width="10" fill="none" stroke-linecap="round"/>
        <rect x="126" y="142" width="68" height="66" rx="10" fill="#ffffff" opacity="0.9"/>
      `);
    case 'tall_shampoo_bottle':
      return g(`
        <rect x="120" y="88" width="80" height="156" rx="18" fill="${c1}"/>
        <rect x="142" y="62" width="36" height="28" rx="6" fill="${c2}"/>
        <rect x="132" y="128" width="56" height="82" rx="8" fill="#ffffff" opacity="0.9"/>
      `);
    case 'toothpaste_tube':
      return g(`
        <polygon points="104,76 216,76 190,214 130,214" fill="#ffffff" stroke="${c1}" stroke-width="5"/>
        <rect x="140" y="214" width="40" height="24" rx="4" fill="${c2}"/>
        <rect x="124" y="122" width="72" height="40" rx="8" fill="${c1}"/>
      `);
    case 'toothbrush_set':
      return g(`
        <rect x="116" y="74" width="14" height="162" rx="7" fill="${c1}"/>
        <rect x="108" y="76" width="22" height="34" rx="5" fill="#ffffff" stroke="${c1}" stroke-width="3"/>
        <rect x="176" y="82" width="14" height="154" rx="7" fill="${c2}"/>
        <rect x="168" y="84" width="22" height="34" rx="5" fill="#ffffff" stroke="${c2}" stroke-width="3"/>
      `);
    case 'trash_roll':
      return g(`
        <rect x="114" y="84" width="92" height="148" rx="22" fill="#334155"/>
        <ellipse cx="160" cy="84" rx="46" ry="14" fill="#64748b"/>
        <ellipse cx="160" cy="84" rx="16" ry="5" fill="#0f172a"/>
      `);
    case 'dish_soap_pump':
      return g(`
        <rect x="110" y="106" width="100" height="134" rx="24" fill="#f7fee7" stroke="#65a30d" stroke-width="5"/>
        <rect x="144" y="74" width="32" height="32" rx="6" fill="#65a30d"/>
        <circle cx="160" cy="168" r="24" fill="#facc15"/>
      `);
    case 'trigger_spray_bottle':
      return g(`
        <path d="M126 106 L194 106 L210 236 L110 236 Z" fill="#ffffff" stroke="${c1}" stroke-width="5"/>
        <path d="M136 74 L190 74 L182 106 L142 106 Z" fill="${c2}"/>
        <path d="M136 82 L106 90 L106 104" stroke="${c1}" stroke-width="8" fill="none" stroke-linecap="round"/>
        <rect x="130" y="148" width="60" height="58" rx="8" fill="${c1}" opacity="0.2"/>
      `);
    case 'first_aid_kit':
      return g(`
        <rect x="76" y="104" width="168" height="122" rx="18" fill="#ffffff" stroke="#dc2626" stroke-width="5"/>
        <path d="M136 104 L136 86 L184 86 L184 104" fill="none" stroke="#dc2626" stroke-width="6"/>
        <rect x="148" y="136" width="24" height="58" rx="4" fill="#dc2626"/>
        <rect x="131" y="153" width="58" height="24" rx="4" fill="#dc2626"/>
      `);
    case 'facial_cotton_roll':
      return g(`
        <ellipse cx="160" cy="98" rx="54" ry="16" fill="#ffffff" stroke="#0f766e" stroke-width="4"/>
        <rect x="106" y="98" width="108" height="130" fill="#ffffff" stroke="#0f766e" stroke-width="4"/>
        <rect x="122" y="140" width="76" height="44" rx="8" fill="#ccfbf1"/>
      `);
    case 'cloth_roll':
      return g(`
        <rect x="102" y="92" width="116" height="138" rx="14" fill="#ffedd5" stroke="#ea580c" stroke-width="4"/>
        <line x1="102" y1="142" x2="218" y2="142" stroke="#ea580c" stroke-dasharray="6 6" stroke-width="3"/>
      `);
    case 'battery_blister':
      return g(`
        <rect x="86" y="94" width="148" height="136" rx="14" fill="#f8fafc" stroke="#1e293b" stroke-width="4"/>
        <rect x="106" y="114" width="24" height="92" rx="4" fill="#f59e0b"/><rect x="148" y="114" width="24" height="92" rx="4" fill="#1e293b"/><rect x="190" y="114" width="24" height="92" rx="4" fill="#f59e0b"/>
      `);
    case 'sheet_box':
      return g(`
        <rect x="84" y="96" width="152" height="128" rx="16" fill="${c1}"/>
        <rect x="100" y="114" width="120" height="86" rx="10" fill="#ffffff"/>
        <rect x="116" y="132" width="88" height="14" rx="5" fill="${c2}"/>
      `);
    case 'scent_sachet':
      return g(`
        <rect x="104" y="94" width="112" height="142" rx="14" fill="#ede9fe" stroke="#6d28d9" stroke-width="4"/>
        <path d="M160 64 L160 94" stroke="#6d28d9" stroke-width="5"/>
        <circle cx="160" cy="164" r="24" fill="#a78bfa"/>
      `);
    case 'tape_roll':
      return g(`
        <circle cx="160" cy="160" r="68" fill="${c2}" stroke="${c1}" stroke-width="10"/>
        <circle cx="160" cy="160" r="32" fill="#ffffff"/>
      `);
    case 'pocket_sanitizer':
      return g(`
        <rect x="124" y="88" width="72" height="144" rx="24" fill="#ecfdf5" stroke="#059669" stroke-width="5"/>
        <rect x="144" y="64" width="32" height="24" rx="6" fill="#059669"/>
        <circle cx="160" cy="160" r="20" fill="#34d399"/>
      `);
    case 'effervescent_tabs':
      return g(`
        <circle cx="132" cy="160" r="34" fill="#e0f2fe" stroke="#0284c7" stroke-width="5"/>
        <circle cx="188" cy="160" r="34" fill="#ffffff" stroke="#0284c7" stroke-width="5"/>
        <circle cx="160" cy="108" r="10" fill="#38bdf8"/>
      `);
    case 'bandage_box':
      return g(`
        <rect x="82" y="106" width="156" height="114" rx="16" fill="#fff1f2" stroke="#e11d48" stroke-width="4"/>
        <rect x="108" y="142" width="104" height="32" rx="16" fill="#fda4af"/>
        <rect x="142" y="146" width="36" height="24" rx="4" fill="#ffffff"/>
      `);
    case 'ziplock_box':
      return g(`
        <rect x="78" y="114" width="164" height="104" rx="14" fill="#0d9488"/>
        <rect x="94" y="138" width="132" height="62" rx="8" fill="#f0fdfa"/>
        <line x1="94" y1="150" x2="226" y2="150" stroke="#14b8a6" stroke-width="4"/>
      `);
    case 'razor_stand':
      return g(`
        <rect x="116" y="76" width="88" height="34" rx="8" fill="#1e293b"/>
        <rect x="150" y="110" width="20" height="110" rx="10" fill="#64748b"/>
        <ellipse cx="160" cy="226" rx="48" ry="12" fill="#334155"/>
      `);
    case 'sleep_eye_mask':
      return g(`
        <path d="M74 146 C100 108 138 118 160 134 C182 118 220 108 246 146 C246 190 202 206 160 184 C118 206 74 190 74 146 Z" fill="#7c3aed"/>
        <path d="M104 152 Q122 162 138 152 M182 152 Q200 162 216 152" stroke="#fde047" stroke-width="4" fill="none" stroke-linecap="round"/>
      `);
    case 'silicone_pads':
      return g(`
        <circle cx="122" cy="144" r="24" fill="#e4e4e7" stroke="#52525b" stroke-width="4"/>
        <circle cx="194" cy="144" r="24" fill="#e4e4e7" stroke="#52525b" stroke-width="4"/>
        <circle cx="158" cy="192" r="24" fill="#d4d4d8" stroke="#52525b" stroke-width="4"/>
      `);
    case 'charcoal_box':
      return g(`
        <rect x="90" y="106" width="140" height="114" rx="18" fill="#047857"/>
        <rect x="108" y="124" width="104" height="52" rx="10" fill="#ecfdf5"/>
        <circle cx="136" cy="150" r="8" fill="#064e3b"/><circle cx="160" cy="150" r="8" fill="#064e3b"/><circle cx="184" cy="150" r="8" fill="#064e3b"/>
      `);
    case 'scrub_sponge':
      return g(`
        <rect x="88" y="114" width="144" height="72" rx="16" fill="#fde047"/>
        <rect x="88" y="168" width="144" height="32" rx="10" fill="#15803d"/>
      `);
    case 'shoe_foam_brush':
      return g(`
        <rect x="122" y="104" width="76" height="136" rx="18" fill="#0284c7"/>
        <rect x="116" y="72" width="88" height="32" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="4"/>
        <circle cx="138" cy="84" r="5" fill="#7dd3fc"/><circle cx="160" cy="84" r="5" fill="#7dd3fc"/><circle cx="182" cy="84" r="5" fill="#7dd3fc"/>
      `);
    case 'drain_granules':
      return g(`
        <rect x="116" y="88" width="88" height="148" rx="16" fill="#4338ca"/>
        <rect x="128" y="66" width="64" height="24" rx="6" fill="#818cf8"/>
        <circle cx="160" cy="160" r="24" fill="#ffffff"/>
      `);
    case 'manicure_case':
      return g(`
        <rect x="96" y="88" width="128" height="148" rx="18" fill="#18181b"/>
        <rect x="116" y="114" width="16" height="84" rx="4" fill="#cbd5e1"/><rect x="152" y="114" width="16" height="96" rx="4" fill="#94a3b8"/><rect x="188" y="114" width="16" height="78" rx="4" fill="#cbd5e1"/>
      `);
    case 'compressed_towels':
      return g(`
        <circle cx="122" cy="144" r="24" fill="#ffffff" stroke="#0369a1" stroke-width="4"/>
        <circle cx="192" cy="144" r="24" fill="#ffffff" stroke="#0369a1" stroke-width="4"/>
        <circle cx="158" cy="190" r="24" fill="#e0f2fe" stroke="#0369a1" stroke-width="4"/>
      `);
    case 'velvet_hangers':
      return g(`
        <path d="M160 88 C160 72 180 72 180 88 C180 98 160 100 160 112" stroke="#94a3b8" stroke-width="6" fill="none"/>
        <path d="M160 112 L72 186 L248 186 Z" fill="none" stroke="#52525b" stroke-width="12" stroke-linejoin="round"/>
      `);
    case 'lint_roller':
      return g(`
        <rect x="94" y="84" width="132" height="58" rx="16" fill="#ffffff" stroke="#334155" stroke-width="5"/>
        <path d="M160 142 L160 232" stroke="#334155" stroke-width="16" stroke-linecap="round"/>
      `);
    case 'groove_brush':
      return g(`
        <path d="M84 184 L216 116 L232 138 L100 206 Z" fill="#0f766e"/>
        <rect x="86" y="192" width="44" height="30" rx="4" fill="#2dd4bf"/>
      `);
    case 'earplugs_case':
      return g(`
        <rect x="92" y="114" width="136" height="96" rx="28" fill="#4f46e5"/>
        <circle cx="132" cy="162" r="18" fill="#ffffff"/><circle cx="188" cy="162" r="18" fill="#ffffff"/>
      `);
    case 'led_bulb':
      return g(`
        <circle cx="160" cy="132" r="52" fill="#fef08a" stroke="#d97706" stroke-width="4"/>
        <rect x="136" y="182" width="48" height="44" rx="8" fill="#94a3b8"/>
      `);
    case 'acrylic_drawer_box':
      return g(`
        <rect x="82" y="92" width="156" height="138" rx="16" fill="#f0f9ff" stroke="#0284c7" stroke-width="4"/>
        <rect x="96" y="142" width="128" height="34" rx="8" fill="#ffffff" stroke="#7dd3fc" stroke-width="3"/>
        <rect x="96" y="184" width="128" height="34" rx="8" fill="#ffffff" stroke="#7dd3fc" stroke-width="3"/>
      `);
    case 'fabric_bin':
      return g(`
        <rect x="78" y="110" width="164" height="114" rx="16" fill="#475569"/>
        <rect x="72" y="94" width="176" height="24" rx="8" fill="#94a3b8"/>
        <rect x="132" y="150" width="56" height="14" rx="7" fill="#ffffff"/>
      `);
    case 'magnetic_spice_rack':
      return g(`
        <rect x="78" y="128" width="164" height="84" rx="10" fill="#1e293b"/>
        <rect x="96" y="90" width="32" height="58" rx="6" fill="#f59e0b"/><rect x="142" y="84" width="32" height="64" rx="6" fill="#ef4444"/><rect x="188" y="94" width="32" height="54" rx="6" fill="#22c55e"/>
      `);
    case 'precision_bit_kit':
      return g(`
        <rect x="86" y="86" width="148" height="148" rx="16" fill="#334155"/>
        <rect x="106" y="106" width="22" height="108" rx="8" fill="#f59e0b"/>
        <rect x="142" y="110" width="12" height="28" rx="2" fill="#cbd5e1"/><rect x="166" y="110" width="12" height="28" rx="2" fill="#cbd5e1"/><rect x="190" y="110" width="12" height="28" rx="2" fill="#cbd5e1"/>
      `);
    case 'brass_ruler_set':
      return g(`
        <rect x="78" y="138" width="164" height="44" rx="6" fill="#d97706"/>
        <line x1="96" y1="138" x2="96" y2="152" stroke="#451a03" stroke-width="3"/><line x1="126" y1="138" x2="126" y2="156" stroke="#451a03" stroke-width="3"/><line x1="156" y1="138" x2="156" y2="152" stroke="#451a03" stroke-width="3"/><line x1="186" y1="138" x2="186" y2="156" stroke="#451a03" stroke-width="3"/>
      `);
    case 'angled_pen_caddy':
      return g(`
        <path d="M104 102 L216 122 L216 226 L104 226 Z" fill="#0d9488"/>
        <rect x="124" y="72" width="12" height="56" rx="4" fill="#fbbf24" transform="rotate(-12 130 100)"/>
        <rect x="156" y="68" width="12" height="60" rx="4" fill="#f43f5e"/>
      `);
    case 'magnetic_cable_clips':
      return g(`
        <rect x="86" y="170" width="148" height="40" rx="12" fill="#18181b"/>
        <circle cx="122" cy="170" r="18" fill="#71717a"/><circle cx="160" cy="170" r="18" fill="#71717a"/><circle cx="198" cy="170" r="18" fill="#71717a"/>
      `);
    case 'edc_folding_tool':
      return g(`
        <rect x="88" y="148" width="116" height="36" rx="12" fill="#3f3f46"/>
        <polygon points="184,148 242,126 232,162 184,166" fill="#cbd5e1"/>
      `);
    case 'stone_coasters':
      return g(`
        <circle cx="142" cy="146" r="46" fill="#e4e4e7" stroke="#52525b" stroke-width="4"/>
        <circle cx="182" cy="174" r="46" fill="#f4f4f5" stroke="#52525b" stroke-width="4"/>
      `);
    case 'washi_sticker_set':
      return g(`
        <circle cx="122" cy="134" r="34" fill="#f472b6"/><circle cx="122" cy="134" r="16" fill="#ffffff"/>
        <rect x="156" y="144" width="76" height="72" rx="10" fill="#fdf2f8" stroke="#be185d" stroke-width="4"/>
      `);
    case 'planter_duo':
      return g(`
        <rect x="112" y="144" width="96" height="84" rx="18" fill="#ffffff" stroke="#15803d" stroke-width="5"/>
        <path d="M160 144 C132 96 108 110 132 144 M160 144 C188 96 212 110 188 144" fill="#22c55e"/>
      `);
    case 'pomodoro_timer':
      return g(`
        <rect x="104" y="94" width="112" height="128" rx="26" fill="#1e293b"/>
        <circle cx="160" cy="158" r="38" fill="#ffffff"/>
        <text x="160" y="166" text-anchor="middle" font-size="24" font-weight="800" fill="#0284c7">25:00</text>
      `);
    case 'collapsible_cup':
      return g(`
        <path d="M112 108 L208 108 L194 218 L126 218 Z" fill="#0ea5e9"/>
        <line x1="116" y1="142" x2="204" y2="142" stroke="#ffffff" stroke-width="4"/>
        <line x1="120" y1="178" x2="200" y2="178" stroke="#ffffff" stroke-width="4"/>
      `);
    case 'pencil_sharpener':
      return g(`
        <rect x="102" y="106" width="116" height="114" rx="20" fill="#b45309"/>
        <circle cx="144" cy="152" r="24" fill="#fef3c7"/>
        <path d="M218 148 L244 148 L244 176" stroke="#334155" stroke-width="8" fill="none"/>
      `);
    case 'metal_pocket_mirror':
      return g(`
        <ellipse cx="160" cy="160" rx="64" ry="52" fill="#cbd5e1" stroke="#475569" stroke-width="6"/>
        <line x1="126" y1="138" x2="174" y2="186" stroke="#ffffff" stroke-width="5" opacity="0.8"/>
      `);
    case 'suction_hooks':
      return g(`
        <circle cx="122" cy="144" r="28" fill="#bae6fd" stroke="#0369a1" stroke-width="4"/>
        <path d="M122 144 L122 190 C122 204 140 204 140 190" stroke="#0369a1" stroke-width="6" fill="none"/>
        <circle cx="196" cy="144" r="28" fill="#bae6fd" stroke="#0369a1" stroke-width="4"/>
        <path d="M196 144 L196 190 C196 204 214 204 214 190" stroke="#0369a1" stroke-width="6" fill="none"/>
      `);
    case 'woven_cup_sling':
      return g(`
        <path d="M132 124 C132 68 188 68 188 124" fill="none" stroke="#b45309" stroke-width="8"/>
        <rect x="116" y="138" width="88" height="80" rx="14" fill="#fef3c7" stroke="#78350f" stroke-width="5"/>
      `);
    case 'hole_puncher':
      return g(`
        <rect x="86" y="160" width="148" height="44" rx="12" fill="#4338ca"/>
        <path d="M96 160 L216 112 L226 138 L106 176 Z" fill="#818cf8"/>
      `);
    case 'id_card_sleeve':
      return g(`
        <rect x="108" y="88" width="104" height="148" rx="14" fill="#f1f5f9" stroke="#334155" stroke-width="5"/>
        <circle cx="160" cy="142" r="22" fill="#94a3b8"/>
        <rect x="128" y="178" width="64" height="14" rx="6" fill="#64748b"/>
      `);
    case 'sewing_kit_box':
      return g(`
        <rect x="84" y="106" width="152" height="114" rx="16" fill="#fff1f2" stroke="#be123c" stroke-width="4"/>
        <rect x="104" y="128" width="24" height="46" rx="4" fill="#e11d48"/><rect x="144" y="128" width="24" height="46" rx="4" fill="#3b82f6"/><rect x="184" y="128" width="24" height="46" rx="4" fill="#f59e0b"/>
      `);
    case 'cat_magnets':
      return g(`
        <circle cx="132" cy="144" r="28" fill="#f59e0b"/><circle cx="188" cy="166" r="28" fill="#18181b"/>
        <polygon points="112,126 122,102 134,122" fill="#f59e0b"/><polygon points="172,146 182,122 194,142" fill="#18181b"/>
      `);
    case 'grabber_claw':
      return g(`
        <line x1="94" y1="216" x2="206" y2="104" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
        <path d="M202 108 L234 92 M206 108 L224 138" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>
      `);
    case 'wood_tablet_stand':
      return g(`
        <rect x="96" y="88" width="128" height="92" rx="12" fill="#18181b" stroke="#78350f" stroke-width="6"/>
        <path d="M126 180 L114 226 L206 226 L194 180 Z" fill="#92400e"/>
      `);
    case 'analog_alarm_clock':
      return g(`
        <circle cx="122" cy="96" r="18" fill="#0f766e"/><circle cx="198" cy="96" r="18" fill="#0f766e"/>
        <circle cx="160" cy="162" r="64" fill="#ffffff" stroke="#0f766e" stroke-width="8"/>
        <line x1="160" y1="162" x2="160" y2="128" stroke="#18181b" stroke-width="5" stroke-linecap="round"/>
        <line x1="160" y1="162" x2="188" y2="174" stroke="#2dd4bf" stroke-width="4" stroke-linecap="round"/>
      `);
    case 'toiletry_hang_bag':
      return g(`
        <path d="M160 66 C160 54 176 54 176 66" stroke="#475569" stroke-width="5" fill="none"/>
        <rect x="96" y="86" width="128" height="148" rx="18" fill="#1e293b"/>
        <rect x="110" y="106" width="100" height="44" rx="8" fill="#334155"/><rect x="110" y="164" width="100" height="52" rx="8" fill="#475569"/>
      `);
    case 'ceramic_key_tray':
      return g(`
        <ellipse cx="160" cy="176" rx="88" ry="38" fill="#ffffff" stroke="#52525b" stroke-width="5"/>
        <circle cx="136" cy="172" r="14" fill="none" stroke="#d97706" stroke-width="5"/>
        <line x1="150" y1="172" x2="196" y2="172" stroke="#d97706" stroke-width="5"/>
      `);
    case 'stepped_acrylic_case':
      return g(`
        <rect x="82" y="86" width="156" height="144" rx="14" fill="#f0f9ff" stroke="#0284c7" stroke-width="4"/>
        <rect x="96" y="182" width="128" height="24" fill="#bae6fd"/><rect x="108" y="148" width="104" height="24" fill="#7dd3fc"/><rect x="122" y="114" width="76" height="24" fill="#38bdf8"/>
      `);
    case 'tactical_flashlight':
      return g(`
        <rect x="74" y="140" width="128" height="38" rx="10" fill="#18181b"/>
        <polygon points="202,130 236,120 236,198 202,188" fill="#f59e0b"/>
      `);
    case 'gel_pen_pack':
      return g(`
        <rect x="114" y="76" width="16" height="156" rx="6" fill="#18181b"/>
        <rect x="152" y="76" width="16" height="156" rx="6" fill="#27272a"/>
        <rect x="190" y="76" width="16" height="156" rx="6" fill="#52525b"/>
      `);
    case 'drawstring_nylon_pouch':
      return g(`
        <path d="M104 114 L216 114 L232 224 L88 224 Z" fill="#047857"/>
        <line x1="100" y1="126" x2="220" y2="126" stroke="#34d399" stroke-width="6"/>
      `);
    case 'sommelier_opener':
      return g(`
        <rect x="140" y="78" width="28" height="114" rx="10" fill="#475569"/>
        <path d="M154 192 Q144 206 164 214 Q144 222 164 230" stroke="#94a3b8" stroke-width="5" fill="none"/>
      `);
    case 'led_sensor_bar':
      return g(`
        <rect x="66" y="138" width="188" height="24" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="4"/>
        <polygon points="84,162 236,162 264,218 56,218" fill="#fef08a" opacity="0.65"/>
      `);
    case 'butane_canister':
      return g(`
        <rect x="118" y="88" width="84" height="150" rx="16" fill="#334155"/>
        <rect x="148" y="64" width="24" height="24" rx="4" fill="#f97316"/>
        <rect x="130" y="134" width="60" height="58" rx="8" fill="#f97316"/>
      `);

    // 烟酒饮品
    case 'whisky_amber_bottle':
      return g(`
        <rect x="144" y="60" width="32" height="44" rx="4" fill="#451a03"/>
        <rect x="108" y="104" width="104" height="136" rx="18" fill="#b45309"/>
        <rect x="122" y="138" width="76" height="68" rx="6" fill="#fffbeb"/>
        <text x="160" y="176" text-anchor="middle" font-size="18" font-weight="900" fill="#78350f">12Y</text>
      `);
    case 'craft_beer_cans':
    case 'chuhai_cans':
    case 'mojito_cans':
    case 'lychee_soda_cans':
    case 'apple_cider_can':
      return g(`
        <rect x="94" y="94" width="74" height="142" rx="16" fill="${c1}"/>
        <rect x="154" y="106" width="74" height="136" rx="16" fill="${c2}"/>
        <ellipse cx="131" cy="98" rx="34" ry="8" fill="#e2e8f0"/>
        <ellipse cx="191" cy="110" rx="34" ry="8" fill="#e2e8f0"/>
        <circle cx="191" cy="174" r="22" fill="#ffffff" opacity="0.9"/>
      `);
    case 'sake_bottle_cup':
      return g(`
        <rect x="138" y="64" width="28" height="46" rx="4" fill="#1e293b"/>
        <rect x="114" y="108" width="76" height="132" rx="18" fill="#0f172a"/>
        <rect x="124" y="138" width="56" height="68" rx="4" fill="#ffffff"/>
        <rect x="198" y="192" width="44" height="44" rx="6" fill="#94a3b8"/>
      `);
    case 'gin_botanical_bottle':
      return g(`
        <rect x="112" y="96" width="96" height="142" rx="20" fill="#ccfbf1" stroke="#0f766e" stroke-width="5"/>
        <rect x="142" y="64" width="36" height="32" rx="6" fill="#0f766e"/>
        <circle cx="160" cy="166" r="26" fill="#ffffff"/>
      `);
    case 'sparkling_wine':
      return g(`
        <rect x="144" y="54" width="32" height="58" rx="6" fill="#ca8a04"/>
        <path d="M144 108 C122 128 114 156 114 238 L206 238 C206 156 198 128 176 108 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="4"/>
        <rect x="128" y="152" width="64" height="54" rx="6" fill="#ffffff"/>
      `);
    case 'dual_liqueur_glasses':
      return g(`
        <rect x="96" y="88" width="60" height="146" rx="12" fill="#451a03"/>
        <rect x="164" y="88" width="60" height="146" rx="12" fill="#b45309"/>
        <rect x="106" y="142" width="40" height="52" rx="4" fill="#fef3c7"/>
        <rect x="174" y="142" width="40" height="52" rx="4" fill="#fffbeb"/>
      `);
    case 'soju_green_bottles':
      return g(`
        <rect x="108" y="92" width="52" height="146" rx="14" fill="#16a34a"/>
        <rect x="166" y="92" width="52" height="146" rx="14" fill="#22c55e"/>
        <rect x="116" y="142" width="36" height="48" rx="4" fill="#ffffff"/>
        <rect x="174" y="142" width="36" height="48" rx="4" fill="#ffffff"/>
      `);
    case 'sangria_carafe':
    case 'yuzu_bottle':
    case 'osmanthus_rice_wine':
      return g(`
        <rect x="144" y="64" width="32" height="42" rx="4" fill="${c1}"/>
        <circle cx="160" cy="176" r="64" fill="${c2}" stroke="${c1}" stroke-width="5"/>
        <rect x="122" y="154" width="76" height="44" rx="8" fill="#ffffff" opacity="0.92"/>
      `);
    case 'rocks_glass_iceball':
      return g(`
        <path d="M104 114 L216 114 L202 228 L118 228 Z" fill="#ffffff" stroke="#334155" stroke-width="5"/>
        <circle cx="160" cy="172" r="28" fill="#bae6fd" opacity="0.75"/>
      `);
    case 'walnut_ashtray':
      return g(`
        <rect x="80" y="144" width="160" height="68" rx="18" fill="#78350f"/>
        <ellipse cx="160" cy="150" rx="52" ry="18" fill="#451a03"/>
        <circle cx="206" cy="108" r="18" fill="none" stroke="#94a3b8" stroke-width="5"/>
      `);
    case 'slim_cig_case':
      return g(`
        <rect x="104" y="84" width="112" height="156" rx="16" fill="#27272a"/>
        <rect x="116" y="96" width="88" height="44" rx="8" fill="#52525b"/>
        <rect x="134" y="64" width="16" height="24" rx="4" fill="#ffffff"/>
      `);
    case 'filter_tips_pack':
      return g(`
        <rect x="92" y="98" width="136" height="128" rx="16" fill="#0f766e"/>
        <rect x="112" y="120" width="96" height="84" rx="10" fill="#f0fdfa"/>
        <circle cx="140" cy="160" r="14" fill="#5eead4"/><circle cx="180" cy="160" r="14" fill="#14b8a6"/>
      `);
    case 'cold_drip_tower':
      return g(`
        <rect x="118" y="64" width="84" height="58" rx="16" fill="#e0f2fe" stroke="#334155" stroke-width="4"/>
        <rect x="138" y="126" width="44" height="32" rx="10" fill="#b45309"/>
        <path d="M114 166 L206 166 L216 238 L104 238 Z" fill="#fef3c7" stroke="#334155" stroke-width="4"/>
      `);
    case 'iced_latte_bottles':
    case 'grapefruit_juice_bottle':
    case 'hk_milk_tea_bottle':
    case 'perrier_green_bottle':
    case 'lemon_tea_bottle':
      return g(`
        <rect x="122" y="82" width="76" height="156" rx="22" fill="${c1}"/>
        <rect x="142" y="62" width="36" height="22" rx="5" fill="${c2}"/>
        <rect x="128" y="132" width="64" height="72" rx="8" fill="#ffffff" opacity="0.92"/>
        <circle cx="160" cy="168" r="18" fill="${c2}"/>
      `);
    case 'matcha_whisk_bowl':
      return g(`
        <path d="M88 138 C88 214 120 226 160 226 C200 226 232 214 232 138 Z" fill="#15803d"/>
        <ellipse cx="160" cy="138" rx="72" ry="18" fill="#4ade80"/>
        <rect x="184" y="76" width="24" height="44" rx="8" fill="#d97706"/>
      `);
    case 'tea_pouch_jar':
    case 'chamomile_teapot':
      return g(`
        <circle cx="160" cy="166" r="56" fill="#ffffff" stroke="${c1}" stroke-width="5"/>
        <path d="M214 152 C240 152 240 186 214 186" fill="none" stroke="${c1}" stroke-width="7"/>
        <ellipse cx="160" cy="176" rx="42" ry="26" fill="${c2}" opacity="0.72"/>
      `);
    case 'drip_coffee_packet':
      return g(`
        <rect x="94" y="88" width="132" height="148" rx="16" fill="#451a03"/>
        <rect x="112" y="114" width="96" height="96" rx="10" fill="#fef3c7"/>
        <circle cx="160" cy="158" r="22" fill="#78350f"/>
      `);
    case 'mulled_wine_kit':
      return g(`
        <rect x="86" y="102" width="148" height="126" rx="16" fill="#881337"/>
        <rect x="106" y="122" width="44" height="86" rx="8" fill="#f59e0b"/>
        <circle cx="188" cy="166" r="24" fill="#fb923c" stroke="#fef3c7" stroke-width="4"/>
      `);
    case 'mint_pearls_tin':
      return g(`
        <rect x="96" y="112" width="128" height="96" rx="22" fill="#0284c7"/>
        <circle cx="140" cy="160" r="14" fill="#bae6fd"/><circle cx="180" cy="160" r="14" fill="#38bdf8"/>
      `);
    case 'ginger_tea_cubes':
      return g(`
        <rect x="102" y="92" width="116" height="142" rx="18" fill="#ffedd5" stroke="#7c2d12" stroke-width="5"/>
        <rect x="122" y="138" width="32" height="32" rx="6" fill="#7c2d12"/><rect x="166" y="152" width="32" height="32" rx="6" fill="#9a3412"/>
      `);
    case 'covered_crystal_ashtray':
      return g(`
        <circle cx="160" cy="164" r="64" fill="#e2e8f0" stroke="#334155" stroke-width="5"/>
        <circle cx="160" cy="164" r="34" fill="#94a3b8"/>
      `);

    // 小家电
    case 'air_fryer_window':
      return g(`
        <rect x="96" y="78" width="128" height="158" rx="28" fill="#18181b"/>
        <rect x="114" y="142" width="92" height="68" rx="12" fill="#f59e0b" opacity="0.88"/>
        <circle cx="160" cy="108" r="12" fill="#38bdf8"/>
      `);
    case 'espresso_machine':
      return g(`
        <rect x="86" y="84" width="148" height="148" rx="18" fill="#27272a"/>
        <rect x="104" y="100" width="112" height="44" rx="8" fill="#d4d4d8"/>
        <rect x="142" y="144" width="36" height="18" rx="4" fill="#d97706"/>
        <rect x="136" y="182" width="48" height="38" rx="8" fill="#ffffff"/>
      `);
    case 'mist_humidifier':
      return g(`
        <path d="M150 70 Q160 52 170 70" stroke="#7dd3fc" stroke-width="6" fill="none" stroke-linecap="round"/>
        <rect x="104" y="96" width="112" height="142" rx="34" fill="#0284c7"/>
        <rect x="122" y="122" width="76" height="58" rx="16" fill="#e0f2fe"/>
      `);
    case 'supersonic_hairdryer':
      return g(`
        <rect x="102" y="90" width="112" height="56" rx="28" fill="#334155"/>
        <circle cx="130" cy="118" r="18" fill="#ffffff"/>
        <rect x="148" y="146" width="28" height="92" rx="12" fill="#94a3b8"/>
      `);
    case 'gooseneck_kettle':
      return g(`
        <path d="M104 128 L196 128 L206 218 L94 218 Z" fill="#18181b"/>
        <path d="M196 196 Q244 188 238 118" stroke="#18181b" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M102 142 C74 142 74 196 98 196" stroke="#71717a" stroke-width="10" fill="none"/>
      `);
    case 'electric_skillet_pot':
      return g(`
        <rect x="86" y="114" width="148" height="106" rx="24" fill="#0f766e"/>
        <rect x="64" y="148" width="22" height="24" rx="6" fill="#2dd4bf"/><rect x="234" y="148" width="22" height="24" rx="6" fill="#2dd4bf"/>
        <rect x="106" y="92" width="108" height="24" rx="10" fill="#e2e8f0"/>
      `);
    case 'circulator_fan':
      return g(`
        <circle cx="160" cy="134" r="64" fill="#ffffff" stroke="#0369a1" stroke-width="10"/>
        <circle cx="160" cy="134" r="22" fill="#38bdf8"/>
        <rect x="146" y="198" width="28" height="34" fill="#0369a1"/>
        <ellipse cx="160" cy="234" rx="52" ry="12" fill="#0369a1"/>
      `);
    case 'handheld_steamer':
      return g(`
        <polygon points="106,96 206,76 206,154 118,154" fill="#be185d"/>
        <rect x="146" y="154" width="34" height="84" rx="14" fill="#f472b6"/>
      `);
    case 'handheld_vacuum':
      return g(`
        <rect x="92" y="132" width="136" height="44" rx="20" fill="#334155" transform="rotate(-18 160 154)"/>
        <polygon points="74,176 110,162 118,186 82,196" fill="#64748b"/>
      `);
    case 'cup_warmer_pad':
      return g(`
        <rect x="88" y="188" width="144" height="28" rx="12" fill="#78350f"/>
        <rect x="116" y="110" width="88" height="78" rx="14" fill="#ffffff" stroke="#b45309" stroke-width="5"/>
        <circle cx="160" cy="202" r="6" fill="#fbbf24"/>
      `);
    case 'retro_toaster':
      return g(`
        <rect x="86" y="114" width="148" height="114" rx="24" fill="#fffbeb" stroke="#d97706" stroke-width="5"/>
        <rect x="112" y="88" width="38" height="28" rx="6" fill="#f59e0b"/><rect x="168" y="88" width="38" height="28" rx="6" fill="#f59e0b"/>
      `);
    case 'portable_blender':
      return g(`
        <rect x="122" y="74" width="76" height="112" rx="18" fill="#dcfce7" stroke="#16a34a" stroke-width="4"/>
        <rect x="118" y="186" width="84" height="52" rx="16" fill="#16a34a"/>
      `);
    case 'ceramic_heater':
      return g(`
        <rect x="104" y="88" width="112" height="148" rx="24" fill="#ffedd5" stroke="#ea580c" stroke-width="5"/>
        <rect x="122" y="112" width="76" height="84" rx="14" fill="#fb923c"/>
      `);
    case 'mini_rice_cooker':
      return g(`
        <rect x="94" y="108" width="132" height="122" rx="28" fill="#44403c"/>
        <ellipse cx="160" cy="108" rx="62" ry="18" fill="#a8a29e"/>
        <circle cx="160" cy="176" r="18" fill="#ffffff"/>
      `);
    case 'ultrasonic_bath':
      return g(`
        <rect x="78" y="122" width="164" height="98" rx="26" fill="#f0f9ff" stroke="#0284c7" stroke-width="5"/>
        <circle cx="134" cy="172" r="20" fill="none" stroke="#18181b" stroke-width="4"/><circle cx="186" cy="172" r="20" fill="none" stroke="#18181b" stroke-width="4"/>
      `);
    case 'waffle_press':
      return g(`
        <rect x="80" y="114" width="160" height="106" rx="20" fill="#dc2626"/>
        <rect x="104" y="136" width="112" height="58" rx="10" fill="#fbbf24"/>
      `);
    case 'drip_coffee_maker':
      return g(`
        <rect x="96" y="78" width="128" height="158" rx="16" fill="#451a03"/>
        <rect x="118" y="142" width="84" height="72" rx="14" fill="#fef3c7"/>
      `);
    case 'digital_kitchen_scale':
      return g(`
        <rect x="78" y="106" width="164" height="122" rx="18" fill="#cbd5e1" stroke="#1e293b" stroke-width="4"/>
        <rect x="116" y="184" width="88" height="28" rx="6" fill="#1e293b"/>
        <text x="160" y="204" text-anchor="middle" font-size="16" font-weight="800" fill="#38bdf8">0.1g</text>
      `);
    case 'electric_corkscrew':
      return g(`
        <rect x="136" y="66" width="48" height="168" rx="20" fill="#18181b"/>
        <circle cx="160" cy="128" r="10" fill="#e11d48"/>
      `);
    case 'air_purifier_tower':
      return g(`
        <rect x="112" y="74" width="96" height="162" rx="28" fill="#f0fdfa" stroke="#0f766e" stroke-width="5"/>
        <rect x="128" y="126" width="64" height="76" rx="10" fill="#5eead4" opacity="0.5"/>
      `);
    case 'milk_frother_stand':
      return g(`
        <rect x="150" y="68" width="20" height="84" rx="8" fill="#78350f"/>
        <line x1="160" y1="152" x2="160" y2="212" stroke="#94a3b8" stroke-width="5"/>
        <ellipse cx="160" cy="218" rx="22" ry="8" fill="none" stroke="#94a3b8" stroke-width="5"/>
      `);
    case 'coffee_grinder':
      return g(`
        <rect x="114" y="96" width="92" height="136" rx="20" fill="#52525b"/>
        <ellipse cx="160" cy="96" rx="46" ry="14" fill="#a1a1aa"/>
      `);
    case 'dehumidifier_unit':
      return g(`
        <rect x="96" y="82" width="128" height="154" rx="24" fill="#f0f9ff" stroke="#0369a1" stroke-width="5"/>
        <rect x="122" y="156" width="76" height="58" rx="12" fill="#38bdf8"/>
      `);
    case 'mini_fridge':
      return g(`
        <rect x="98" y="78" width="124" height="160" rx="20" fill="#2563eb"/>
        <rect x="112" y="94" width="96" height="128" rx="12" fill="#93c5fd"/>
        <rect x="192" y="142" width="10" height="32" rx="4" fill="#1e3a8a"/>
      `);
    case 'neck_massager':
      return g(`
        <path d="M98 186 C86 106 234 106 222 186" fill="none" stroke="#4338ca" stroke-width="24" stroke-linecap="round"/>
        <circle cx="110" cy="186" r="18" fill="#818cf8"/><circle cx="210" cy="186" r="18" fill="#818cf8"/>
      `);
    case 'foot_spa_tub':
      return g(`
        <rect x="78" y="122" width="164" height="106" rx="26" fill="#9f1239"/>
        <ellipse cx="160" cy="134" rx="70" ry="18" fill="#fda4af"/>
      `);
    case 'shoe_dryer_horns':
      return g(`
        <path d="M126 194 L126 128 C126 98 92 104 98 134" stroke="#475569" stroke-width="18" fill="none" stroke-linecap="round"/>
        <path d="M194 194 L194 128 C194 98 228 104 222 134" stroke="#475569" stroke-width="18" fill="none" stroke-linecap="round"/>
      `);
    case 'fabric_shaver':
      return g(`
        <circle cx="160" cy="126" r="44" fill="#a1a1aa" stroke="#52525b" stroke-width="5"/>
        <rect x="136" y="168" width="48" height="68" rx="16" fill="#52525b"/>
      `);
    case 'glass_chopper':
      return g(`
        <rect x="106" y="132" width="108" height="96" rx="18" fill="#dcfce7" stroke="#15803d" stroke-width="4"/>
        <rect x="122" y="88" width="76" height="46" rx="14" fill="#15803d"/>
      `);
    case 'mini_washer_drum':
      return g(`
        <rect x="98" y="88" width="124" height="148" rx="24" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="5"/>
        <circle cx="160" cy="164" r="40" fill="#bae6fd" stroke="#0284c7" stroke-width="5"/>
      `);
    case 'electric_grill_pan':
      return g(`
        <rect x="68" y="128" width="184" height="92" rx="18" fill="#18181b"/>
        <line x1="92" y1="152" x2="228" y2="152" stroke="#f97316" stroke-width="6"/><line x1="92" y1="176" x2="228" y2="176" stroke="#f97316" stroke-width="6"/><line x1="92" y1="200" x2="228" y2="200" stroke="#f97316" stroke-width="6"/>
      `);
    case 'instant_water_dispenser':
      return g(`
        <rect x="106" y="76" width="108" height="158" rx="20" fill="#0f766e"/>
        <rect x="126" y="152" width="68" height="62" rx="10" fill="#ccfbf1"/>
      `);
    case 'thermal_label_printer':
      return g(`
        <rect x="86" y="114" width="148" height="106" rx="22" fill="#6d28d9"/>
        <rect x="124" y="74" width="72" height="44" rx="4" fill="#ffffff" stroke="#c4b5fd" stroke-width="3"/>
      `);
    case 'vacuum_sealer':
      return g(`
        <rect x="64" y="142" width="192" height="52" rx="14" fill="#334155"/>
        <rect x="96" y="194" width="128" height="36" fill="#e0f2fe" stroke="#38bdf8" stroke-width="3"/>
      `);
    case 'sunset_projector_lamp':
      return g(`
        <circle cx="160" cy="128" r="50" fill="#f97316"/>
        <circle cx="160" cy="128" r="28" fill="#7c3aed"/>
        <rect x="150" y="178" width="20" height="52" fill="#18181b"/>
      `);
    case 'nightlight_speaker_dock':
      return g(`
        <rect x="84" y="158" width="152" height="62" rx="18" fill="#18181b"/>
        <circle cx="160" cy="120" r="44" fill="#fef08a" stroke="#f59e0b" stroke-width="5"/>
      `);
    case 'uv_sterilizer_box':
      return g(`
        <rect x="78" y="108" width="164" height="114" rx="20" fill="#0284c7"/>
        <rect x="104" y="134" width="112" height="54" rx="10" fill="#bae6fd"/>
      `);
    case 'glass_health_kettle':
      return g(`
        <rect x="112" y="100" width="96" height="118" rx="20" fill="#fffbeb" stroke="#b45309" stroke-width="5"/>
        <rect x="108" y="218" width="104" height="22" rx="8" fill="#b45309"/>
      `);

    // 网络游戏 & 外设
    case 'steam_wallet_card':
    case 'nintendo_voucher_card':
    case 'psn_card':
    case 'xbox_pass_card':
      return g(`
        <rect x="68" y="96" width="184" height="122" rx="18" fill="${c1}"/>
        <circle cx="122" cy="156" r="28" fill="${c2}"/>
        <rect x="164" y="138" width="64" height="14" rx="5" fill="#ffffff"/>
        <rect x="164" y="162" width="44" height="12" rx="5" fill="#ffffff" opacity="0.65"/>
      `);
    case 'hall_gamepad':
      return g(`
        <path d="M88 136 C74 136 66 176 74 202 C82 222 104 218 118 190 L202 190 C216 218 238 222 246 202 C254 176 246 136 232 136 L206 118 L114 118 Z" fill="#18181b"/>
        <circle cx="122" cy="156" r="14" fill="#6366f1"/><circle cx="198" cy="156" r="14" fill="#38bdf8"/>
      `);
    case 'ultralight_mouse':
      return g(`
        <rect x="118" y="78" width="84" height="156" rx="42" fill="#334155"/>
        <line x1="160" y1="78" x2="160" y2="146" stroke="#ffffff" stroke-width="4"/>
        <rect x="154" y="98" width="12" height="26" rx="6" fill="#38bdf8"/>
      `);
    case 'rgb_magnetic_keyboard':
      return g(`
        <rect x="64" y="114" width="192" height="92" rx="14" fill="#18181b"/>
        <rect x="78" y="128" width="24" height="16" rx="4" fill="#e11d48"/><rect x="108" y="128" width="24" height="16" rx="4" fill="#f59e0b"/><rect x="138" y="128" width="24" height="16" rx="4" fill="#38bdf8"/><rect x="168" y="128" width="24" height="16" rx="4" fill="#4ade80"/><rect x="198" y="128" width="44" height="16" rx="4" fill="#a855f7"/>
        <rect x="102" y="172" width="116" height="16" rx="5" fill="#ffffff"/>
      `);
    case 'walnut_wrist_rest':
      return g(`
        <polygon points="74,148 246,148 258,194 62,194" fill="#78350f"/>
        <line x1="88" y1="168" x2="232" y2="168" stroke="#b45309" stroke-width="4"/>
      `);
    case 'esports_deskmat':
      return g(`
        <rect x="64" y="102" width="192" height="122" rx="14" fill="#1e293b" stroke="#475569" stroke-width="5"/>
        <circle cx="160" cy="162" r="32" fill="none" stroke="#38bdf8" stroke-width="4"/>
      `);
    case 'gaming_iem_mic':
      return g(`
        <circle cx="122" cy="148" r="24" fill="#be123c"/><circle cx="198" cy="148" r="24" fill="#be123c"/>
        <path d="M122 172 Q122 216 176 216" stroke="#18181b" stroke-width="6" fill="none"/>
      `);
    case 'hdmi_capture_card':
      return g(`
        <rect x="92" y="122" width="136" height="84" rx="16" fill="#18181b"/>
        <rect x="116" y="148" width="88" height="32" rx="6" fill="#6366f1"/>
      `);
    case 'thumbgrip_screen_kit':
      return g(`
        <rect x="86" y="96" width="148" height="96" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="4"/>
        <circle cx="122" cy="212" r="18" fill="#0284c7"/><circle cx="198" cy="212" r="18" fill="#fb7185"/>
      `);
    case 'desk_headphone_hook':
      return g(`
        <path d="M104 114 L216 114 L216 142 L134 142 L134 218" stroke="#18181b" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      `);
    case 'pixel_matrix_clock':
      return g(`
        <rect x="82" y="92" width="156" height="138" rx="20" fill="#18181b"/>
        <rect x="102" y="112" width="24" height="24" rx="4" fill="#ec4899"/><rect x="134" y="112" width="24" height="24" rx="4" fill="#6d28d9"/><rect x="166" y="112" width="24" height="24" rx="4" fill="#38bdf8"/>
        <rect x="102" y="144" width="24" height="24" rx="4" fill="#facc15"/><rect x="134" y="144" width="24" height="24" rx="4" fill="#4ade80"/>
      `);
    case 'game_crystal_voucher':
      return g(`
        <polygon points="160,72 222,158 160,242 98,158" fill="${c2}" stroke="${c1}" stroke-width="5"/>
        <polygon points="160,72 192,158 160,242" fill="#ffffff" opacity="0.35"/>
      `);
    case 'voxel_cube_world':
      return g(`
        <rect x="98" y="98" width="124" height="124" rx="10" fill="#78350f"/>
        <rect x="98" y="98" width="124" height="44" rx="10" fill="#16a34a"/>
      `);
    case 'game_box_art':
      return g(`
        <rect x="94" y="72" width="132" height="176" rx="14" fill="${c1}"/>
        <rect x="106" y="92" width="108" height="136" rx="8" fill="${c2}"/>
        <circle cx="160" cy="158" r="34" fill="#ffffff" opacity="0.9"/>
        <polygon points="150,142 180,158 150,174" fill="${c1}"/>
      `);

    // 游戏公仔
    case 'cyber_scale_figure':
    case 'twin_tail_sakura_fig':
    case 'katana_statue_fx':
    case 'neon_cyber_bust':
    case 'hollow_mask_duo':
      return g(`
        <ellipse cx="160" cy="230" rx="68" ry="14" fill="${c1}"/>
        <path d="M132 146 L188 146 L198 224 L122 224 Z" fill="${c2}"/>
        <circle cx="160" cy="108" r="32" fill="#fef3c7" stroke="${c1}" stroke-width="4"/>
        <path d="M122 104 C122 72 198 72 198 104" fill="${c1}"/>
      `);
    case 'nendoroid_chibi':
      return g(`
        <ellipse cx="160" cy="228" rx="56" ry="12" fill="#db2777"/>
        <rect x="132" y="168" width="56" height="54" rx="14" fill="#fbbf24"/>
        <circle cx="160" cy="122" r="44" fill="#fffbeb" stroke="#db2777" stroke-width="5"/>
        <circle cx="144" cy="124" r="5" fill="#18181b"/><circle cx="176" cy="124" r="5" fill="#18181b"/>
      `);
    case 'blindbox_knight':
    case 'wizard_crystal_toy':
    case 'shiba_hoodie_blindbox':
      return g(`
        <rect x="88" y="104" width="144" height="132" rx="18" fill="${c1}"/>
        <rect x="82" y="88" width="156" height="32" rx="10" fill="${c2}"/>
        <circle cx="160" cy="170" r="34" fill="#ffffff"/>
        <text x="160" y="183" text-anchor="middle" font-size="36" font-weight="900" fill="${c1}">?</text>
      `);
    case 'levitating_starship':
      return g(`
        <ellipse cx="160" cy="222" rx="66" ry="16" fill="#1e293b"/>
        <polygon points="160,78 226,162 160,148 94,162" fill="#38bdf8" stroke="#1e293b" stroke-width="4"/>
      `);
    case 'mecha_model_kit':
    case 'articulated_action_fig':
      return g(`
        <polygon points="116,104 204,104 220,174 100,174" fill="${c1}"/>
        <polygon points="132,74 188,74 176,104 144,104" fill="${c2}"/>
        <rect x="116" y="174" width="34" height="58" rx="6" fill="#334155"/><rect x="170" y="174" width="34" height="58" rx="6" fill="#334155"/>
      `);
    case 'pixel_chick_keychain':
      return g(`
        <circle cx="160" cy="72" r="14" fill="none" stroke="#94a3b8" stroke-width="5"/>
        <rect x="116" y="104" width="88" height="88" rx="18" fill="#0284c7"/>
        <rect x="148" y="144" width="24" height="14" rx="4" fill="#f59e0b"/>
      `);
    case 'jar_warrior_figurine':
      return g(`
        <ellipse cx="160" cy="166" rx="64" ry="56" fill="#d97706"/>
        <rect x="122" y="96" width="76" height="24" rx="8" fill="#991b1b"/>
      `);
    case 'glitter_acrylic_standee':
      return g(`
        <rect x="108" y="76" width="104" height="148" rx="16" fill="#ede9fe" stroke="#6d28d9" stroke-width="5"/>
        <ellipse cx="160" cy="228" rx="66" ry="12" fill="#6d28d9"/>
        <circle cx="160" cy="144" r="30" fill="#f472b6"/>
      `);
    case 'korok_leaf_plush':
      return g(`
        <ellipse cx="160" cy="176" rx="54" ry="48" fill="#15803d"/>
        <ellipse cx="160" cy="118" rx="46" ry="38" fill="#84cc16"/>
        <circle cx="144" cy="118" r="5" fill="#18181b"/><circle cx="176" cy="118" r="5" fill="#18181b"/>
      `);
    case 'plush_shark_long':
      return g(`
        <path d="M74 166 C92 108 214 108 246 168 L224 196 L94 196 Z" fill="#0369a1"/>
        <polygon points="154,116 174,80 186,118" fill="#0369a1"/>
      `);
    case 'retro_arcade_bricks':
      return g(`
        <path d="M104 78 L216 78 L216 232 L104 232 Z" fill="#be123c"/>
        <rect x="118" y="96" width="84" height="58" rx="6" fill="#18181b"/>
        <rect x="118" y="168" width="84" height="24" rx="4" fill="#f59e0b"/>
      `);
    case 'black_lucky_cat_fig':
      return g(`
        <circle cx="160" cy="132" r="46" fill="#18181b"/>
        <ellipse cx="160" cy="194" rx="48" ry="40" fill="#18181b"/>
        <circle cx="160" cy="190" r="18" fill="#fbbf24"/>
      `);
    case 'kuromi_jester_plush':
      return g(`
        <polygon points="110,118 96,68 142,102" fill="#18181b"/><polygon points="210,118 224,68 178,102" fill="#18181b"/>
        <circle cx="160" cy="148" r="46" fill="#ffffff" stroke="#6d28d9" stroke-width="6"/>
      `);
    case 'creeper_block_lamp':
      return g(`
        <rect x="98" y="96" width="124" height="124" rx="12" fill="#16a34a"/>
        <rect x="122" y="124" width="24" height="24" fill="#18181b"/><rect x="174" y="124" width="24" height="24" fill="#18181b"/>
        <rect x="146" y="152" width="28" height="40" fill="#18181b"/>
      `);
    case 'slime_squishies':
      return g(`
        <ellipse cx="122" cy="168" rx="34" ry="30" fill="#0ea5e9"/>
        <ellipse cx="196" cy="168" rx="34" ry="30" fill="#fb7185"/>
        <ellipse cx="160" cy="136" rx="34" ry="30" fill="#4ade80"/>
      `);
    case 'led_display_cabinet':
      return g(`
        <rect x="78" y="84" width="164" height="148" rx="14" fill="#78350f"/>
        <rect x="92" y="98" width="136" height="120" rx="8" fill="#fffbeb"/>
        <line x1="92" y1="158" x2="228" y2="158" stroke="#d97706" stroke-width="5"/>
      `);
    case 'eevee_plush_ears':
    case 'capybara_orange_plush':
    case 'cotton_doll_outfit':
    case 'corgi_bread_cushion':
    case 'round_seal_plush':
      return g(`
        <ellipse cx="160" cy="164" rx="68" ry="54" fill="${c1}"/>
        <circle cx="160" cy="96" r="18" fill="${c2}"/>
        <circle cx="138" cy="154" r="6" fill="#18181b"/><circle cx="182" cy="154" r="6" fill="#18181b"/>
        <ellipse cx="160" cy="170" rx="18" ry="12" fill="#ffffff" opacity="0.88"/>
      `);
    case 'famicom_keychain':
      return g(`
        <rect x="78" y="116" width="164" height="86" rx="12" fill="#991b1b"/>
        <rect x="92" y="128" width="136" height="62" rx="8" fill="#fbbf24"/>
      `);
    case 'miniature_vending_fridge':
      return g(`
        <rect x="104" y="76" width="112" height="158" rx="14" fill="#0284c7"/>
        <rect x="116" y="92" width="88" height="106" rx="8" fill="#e0f2fe"/>
      `);
    case 'desk_edge_kitty':
      return g(`
        <circle cx="160" cy="144" r="46" fill="#fbbf24"/>
        <polygon points="122,114 134,82 148,108" fill="#ea580c"/><polygon points="198,114 186,82 172,108" fill="#ea580c"/>
      `);
    case 'sakura_treehouse_bricks':
      return g(`
        <rect x="142" y="144" width="36" height="88" fill="#78350f"/>
        <circle cx="160" cy="116" r="64" fill="#f472b6"/>
        <circle cx="122" cy="134" r="38" fill="#fbcfe8"/><circle cx="198" cy="134" r="38" fill="#f472b6"/>
      `);
    case 'platinum_trophy':
      return g(`
        <path d="M112 88 L208 88 L192 162 L128 162 Z" fill="#fde047" stroke="#ca8a04" stroke-width="5"/>
        <rect x="150" y="162" width="20" height="42" fill="#ca8a04"/>
        <rect x="118" y="204" width="84" height="24" rx="6" fill="#38bdf8"/>
      `);
    case 'magnetic_card_brick':
      return g(`
        <rect x="104" y="84" width="112" height="152" rx="14" fill="#e0f2fe" stroke="#334155" stroke-width="5"/>
        <rect x="118" y="98" width="84" height="124" rx="8" fill="#38bdf8" opacity="0.5"/>
      `);
    case 'silver_weapon_keychain':
      return g(`
        <circle cx="160" cy="84" r="18" fill="none" stroke="#71717a" stroke-width="6"/>
        <polygon points="154,104 166,104 172,226 148,226" fill="#3f3f46"/>
      `);
    case 'steampunk_music_box':
      return g(`
        <rect x="92" y="128" width="136" height="92" rx="14" fill="#78350f"/>
        <circle cx="160" cy="112" r="34" fill="#d97706" stroke="#451a03" stroke-width="6"/>
      `);
    case 'penguin_pat_lamp':
      return g(`
        <ellipse cx="160" cy="166" rx="58" ry="64" fill="#0284c7"/>
        <ellipse cx="160" cy="176" rx="40" ry="44" fill="#fef9c3"/>
        <polygon points="150,144 170,144 160,158" fill="#f59e0b"/>
      `);
    case 'pin_ita_frame':
      return g(`
        <rect x="84" y="86" width="152" height="148" rx="12" fill="#18181b"/>
        <rect x="100" y="102" width="120" height="116" rx="6" fill="#27272a"/>
        <circle cx="136" cy="140" r="16" fill="#e11d48"/><circle cx="184" cy="140" r="16" fill="#38bdf8"/><circle cx="160" cy="182" r="16" fill="#fbbf24"/>
      `);
    case 'vinyl_acrylic_holder':
      return g(`
        <rect x="90" y="94" width="140" height="132" rx="16" fill="#eef2ff" stroke="#312e81" stroke-width="4"/>
        <circle cx="160" cy="160" r="46" fill="#18181b"/><circle cx="160" cy="160" r="16" fill="#ec4899"/>
      `);

    // 家具家居
    case 'ergonomic_mesh_chair':
      return g(`
        <rect x="118" y="64" width="84" height="92" rx="22" fill="#1e293b"/>
        <rect x="102" y="160" width="116" height="22" rx="10" fill="#64748b"/>
        <line x1="160" y1="182" x2="160" y2="226" stroke="#334155" stroke-width="10"/>
        <line x1="108" y1="228" x2="212" y2="228" stroke="#334155" stroke-width="8" stroke-linecap="round"/>
      `);
    case 'nordic_oak_desk':
    case 'gateleg_folding_table':
      return g(`
        <rect x="66" y="124" width="188" height="20" rx="6" fill="#92400e"/>
        <rect x="82" y="144" width="14" height="88" rx="4" fill="#b45309"/>
        <rect x="224" y="144" width="14" height="88" rx="4" fill="#b45309"/>
      `);
    case 'corduroy_beanbag':
    case 'three_seat_sofa':
    case 'tatami_floor_chair':
      return g(`
        <rect x="74" y="118" width="172" height="70" rx="24" fill="${c1}"/>
        <rect x="64" y="152" width="192" height="54" rx="18" fill="${c2}"/>
      `);
    case 'pleated_floor_lamp':
      return g(`
        <polygon points="122,126 198,126 184,78 136,78" fill="#fefce8" stroke="#78350f" stroke-width="4"/>
        <line x1="160" y1="126" x2="160" y2="228" stroke="#78350f" stroke-width="8"/>
        <ellipse cx="160" cy="232" rx="44" ry="10" fill="#78350f"/>
      `);
    case 'folded_bedding_duvet':
      return g(`
        <rect x="76" y="114" width="168" height="106" rx="22" fill="${c1}"/>
        <rect x="92" y="102" width="136" height="44" rx="14" fill="#ffffff"/>
        <rect x="76" y="168" width="168" height="52" rx="18" fill="${c2}"/>
      `);
    case 'contour_memory_pillow':
      return g(`
        <path d="M76 154 C76 116 144 128 160 134 C176 128 244 116 244 154 L244 198 L76 198 Z" fill="#ffffff" stroke="#4f46e5" stroke-width="5"/>
      `);
    case 'c_table_wheels':
    case 'round_glass_coffee_table':
      return g(`
        <ellipse cx="160" cy="130" rx="76" ry="22" fill="#e2e8f0" stroke="#57534e" stroke-width="5"/>
        <line x1="112" y1="146" x2="112" y2="226" stroke="#78350f" stroke-width="8"/><line x1="208" y1="146" x2="208" y2="226" stroke="#78350f" stroke-width="8"/>
      `);
    case 'patterned_area_rug':
      return g(`
        <rect x="74" y="92" width="172" height="138" rx="16" fill="#f5f5f4" stroke="#d97706" stroke-width="6"/>
        <polygon points="160,114 214,160 160,206 106,160" fill="#d97706" opacity="0.4"/>
      `);
    case 'arched_floor_mirror':
      return g(`
        <path d="M114 226 L114 126 C114 78 206 78 206 126 L206 226 Z" fill="#e0f2fe" stroke="#44403c" stroke-width="8"/>
        <line x1="136" y1="126" x2="184" y2="174" stroke="#ffffff" stroke-width="5"/>
      `);
    case 'five_tier_bookshelf':
    case 'iron_plant_stand':
      return g(`
        <rect x="96" y="72" width="128" height="162" fill="none" stroke="#1e293b" stroke-width="7"/>
        <line x1="96" y1="126" x2="224" y2="126" stroke="#92400e" stroke-width="7"/>
        <line x1="96" y1="178" x2="224" y2="178" stroke="#92400e" stroke-width="7"/>
      `);
    case 'rattan_nightstand':
    case 'slim_shoe_cabinet':
      return g(`
        <rect x="88" y="96" width="144" height="132" rx="14" fill="#b45309"/>
        <rect x="102" y="112" width="116" height="44" rx="8" fill="#fef3c7"/>
        <rect x="102" y="166" width="116" height="44" rx="8" fill="#fde68a"/>
      `);
    case 'draped_curtains':
    case 'shower_curtain_rod':
      return g(`
        <line x1="68" y1="84" x2="252" y2="84" stroke="#334155" stroke-width="8" stroke-linecap="round"/>
        <rect x="80" y="92" width="72" height="138" rx="8" fill="${c1}"/>
        <rect x="168" y="92" width="72" height="138" rx="8" fill="${c2}"/>
      `);
    case 'camping_moon_chair':
    case 'recliner_cot_chair':
      return g(`
        <path d="M84 118 C84 190 236 190 236 118" fill="${c1}" stroke="#78350f" stroke-width="6"/>
        <line x1="112" y1="176" x2="96" y2="230" stroke="#78350f" stroke-width="7"/><line x1="208" y1="176" x2="224" y2="230" stroke="#78350f" stroke-width="7"/>
      `);
    case 'monitor_riser_shelf':
      return g(`
        <rect x="68" y="148" width="184" height="18" rx="6" fill="#78350f"/>
        <rect x="84" y="166" width="16" height="44" fill="#52525b"/><rect x="220" y="166" width="16" height="44" fill="#52525b"/>
      `);
    case 'bay_window_cushion':
    case 'sofa_throw_blanket':
      return g(`
        <rect x="74" y="138" width="172" height="58" rx="16" fill="${c1}"/>
        <rect x="88" y="152" width="144" height="30" rx="8" fill="${c2}" opacity="0.5"/>
      `);
    case 'velvet_vanity_stool':
      return g(`
        <rect x="108" y="114" width="104" height="44" rx="20" fill="#be185d"/>
        <line x1="126" y1="158" x2="116" y2="228" stroke="#f59e0b" stroke-width="7"/><line x1="194" y1="158" x2="204" y2="228" stroke="#f59e0b" stroke-width="7"/>
      `);
    case 'rolling_utility_cart':
      return g(`
        <line x1="94" y1="86" x2="94" y2="222" stroke="#1e293b" stroke-width="7"/><line x1="226" y1="86" x2="226" y2="222" stroke="#1e293b" stroke-width="7"/>
        <rect x="94" y="102" width="132" height="22" rx="6" fill="#38bdf8"/><rect x="94" y="152" width="132" height="22" rx="6" fill="#38bdf8"/><rect x="94" y="200" width="132" height="22" rx="6" fill="#38bdf8"/>
      `);
    case 'tree_coat_stand':
      return g(`
        <line x1="160" y1="74" x2="160" y2="232" stroke="#78350f" stroke-width="10"/>
        <line x1="160" y1="122" x2="120" y2="94" stroke="#78350f" stroke-width="7" stroke-linecap="round"/><line x1="160" y1="142" x2="202" y2="112" stroke="#78350f" stroke-width="7" stroke-linecap="round"/>
      `);
    case 'folding_step_ladder':
      return g(`
        <line x1="112" y1="84" x2="96" y2="230" stroke="#334155" stroke-width="9"/><line x1="208" y1="84" x2="224" y2="230" stroke="#334155" stroke-width="9"/>
        <rect x="108" y="114" width="104" height="14" rx="4" fill="#f59e0b"/><rect x="104" y="164" width="112" height="14" rx="4" fill="#f59e0b"/>
      `);
    case 'triangular_wedge_pillow':
      return g(`
        <polygon points="84,210 236,210 198,108" fill="#475569"/>
      `);
    case 'wood_pegboard_wall':
      return g(`
        <rect x="82" y="88" width="156" height="142" rx="14" fill="#d97706"/>
        <circle cx="118" cy="122" r="6" fill="#451a03"/><circle cx="160" cy="122" r="6" fill="#451a03"/><circle cx="202" cy="122" r="6" fill="#451a03"/>
        <rect x="110" y="172" width="100" height="14" rx="4" fill="#fef3c7"/>
      `);
    case 'door_seal_strip':
      return g(`
        <rect x="74" y="148" width="172" height="32" rx="16" fill="#52525b"/>
      `);
    case 'zip_fabric_wardrobe':
      return g(`
        <rect x="92" y="76" width="136" height="158" rx="12" fill="#334155"/>
        <line x1="160" y1="76" x2="160" y2="234" stroke="#94a3b8" stroke-width="4" stroke-dasharray="6 4"/>
      `);
    case 'framed_abstract_art':
      return g(`
        <rect x="92" y="78" width="136" height="164" rx="8" fill="#ffffff" stroke="#18181b" stroke-width="8"/>
        <circle cx="152" cy="142" r="32" fill="#18181b"/>
        <line x1="114" y1="202" x2="206" y2="178" stroke="#71717a" stroke-width="6"/>
      `);
    case 'wall_swing_mirror':
      return g(`
        <circle cx="168" cy="156" r="56" fill="#f1f5f9" stroke="#52525b" stroke-width="7"/>
        <line x1="78" y1="156" x2="112" y2="156" stroke="#52525b" stroke-width="8"/>
      `);

    // 美妆服饰
    case 'sunscreen_tube':
      return g(`
        <polygon points="118,80 202,80 188,214 132,214" fill="#ffffff" stroke="#0284c7" stroke-width="5"/>
        <rect x="140" y="214" width="40" height="22" rx="5" fill="#0284c7"/>
        <circle cx="160" cy="138" r="20" fill="#fbbf24"/>
      `);
    case 'golden_cleansing_oil':
      return g(`
        <rect x="120" y="102" width="80" height="136" rx="18" fill="#fde047" stroke="#ca8a04" stroke-width="4"/>
        <path d="M160 102 L160 72 L188 72" stroke="#ca8a04" stroke-width="8" fill="none" stroke-linecap="round"/>
      `);
    case 'lip_gloss_wand':
      return g(`
        <rect x="112" y="128" width="40" height="106" rx="10" fill="#be123c"/>
        <rect x="116" y="88" width="32" height="40" rx="4" fill="#fb7185"/>
        <line x1="186" y1="90" x2="186" y2="210" stroke="#334155" stroke-width="6"/>
        <ellipse cx="186" cy="218" rx="9" ry="14" fill="#be123c"/>
      `);
    case 'nine_pan_eyeshadow':
      return g(`
        <rect x="94" y="94" width="132" height="132" rx="16" fill="#78350f"/>
        <rect x="108" y="108" width="30" height="30" rx="4" fill="#fef3c7"/><rect x="145" y="108" width="30" height="30" rx="4" fill="#d97706"/><rect x="182" y="108" width="30" height="30" rx="4" fill="#b45309"/>
        <rect x="108" y="145" width="30" height="30" rx="4" fill="#f59e0b"/><rect x="145" y="145" width="30" height="30" rx="4" fill="#92400e"/><rect x="182" y="145" width="30" height="30" rx="4" fill="#7c2d12"/>
        <rect x="108" y="182" width="30" height="30" rx="4" fill="#fde68a"/><rect x="145" y="182" width="30" height="30" rx="4" fill="#a8a29e"/><rect x="182" y="182" width="30" height="30" rx="4" fill="#451a03"/>
      `);
    case 'blush_compact_open':
      return g(`
        <circle cx="160" cy="112" r="46" fill="#e2e8f0" stroke="#db2777" stroke-width="5"/>
        <circle cx="160" cy="184" r="48" fill="#fdf2f8" stroke="#db2777" stroke-width="5"/>
        <circle cx="160" cy="184" r="34" fill="#fda4af"/>
      `);
    case 'setting_spray_mist':
      return g(`
        <rect x="128" y="98" width="64" height="140" rx="18" fill="#334155"/>
        <rect x="142" y="72" width="36" height="26" rx="6" fill="#94a3b8"/>
      `);
    case 'skincare_jar_scoop':
      return g(`
        <rect x="96" y="128" width="128" height="94" rx="24" fill="${c1}"/>
        <rect x="108" y="100" width="104" height="32" rx="10" fill="${c2}"/>
        <rect x="116" y="154" width="88" height="44" rx="10" fill="#ffffff" opacity="0.92"/>
      `);
    case 'heavyweight_hoodie':
    case 'mockneck_knitwear':
    case 'double_breasted_trench':
    case 'puffer_down_jacket':
      return g(`
        <path d="M124 84 L196 84 L238 124 L220 226 L186 226 L186 146 L134 146 L134 226 L100 226 L82 124 Z" fill="${c1}"/>
        <circle cx="160" cy="96" r="20" fill="${c2}"/>
      `);
    case 'cargo_trousers':
    case 'straight_denim_jeans':
      return g(`
        <polygon points="108,82 212,82 224,232 174,232 160,148 146,232 96,232" fill="${c1}"/>
        <rect x="108" y="82" width="104" height="18" fill="${c2}"/>
      `);
    case 'washed_baseball_cap':
      return g(`
        <path d="M92 166 C92 104 224 104 224 166 Z" fill="#1e293b"/>
        <path d="M92 166 C132 166 236 168 248 188 C206 196 132 190 92 166 Z" fill="#94a3b8"/>
      `);
    case 'leather_pin_belt':
      return g(`
        <circle cx="160" cy="160" r="64" fill="none" stroke="#78350f" stroke-width="24"/>
        <rect x="196" y="142" width="38" height="36" rx="6" fill="none" stroke="#d97706" stroke-width="6"/>
      `);
    case 'crescent_crossbody':
      return g(`
        <path d="M84 152 C110 218 210 218 236 152 L214 140 C192 184 128 184 106 140 Z" fill="#18181b"/>
        <path d="M94 146 C94 84 226 84 226 146" fill="none" stroke="#38bdf8" stroke-width="8"/>
      `);
    case 'gat_trainer_sneaker':
    case 'shearling_snow_boots':
      return g(`
        <path d="M76 176 L114 128 L156 148 L228 160 C244 166 248 200 228 208 L76 208 Z" fill="${c1}"/>
        <rect x="74" y="198" width="166" height="16" rx="8" fill="${c2}"/>
      `);
    case 'silk_neck_scarf':
      return g(`
        <polygon points="96,104 224,104 160,214" fill="#be185d"/>
        <polygon points="122,118 198,118 160,186" fill="#f9a8d4" opacity="0.5"/>
      `);
    case 'slim_eyeliner_pen':
      return g(`
        <rect x="148" y="84" width="18" height="148" rx="6" fill="#27272a" transform="rotate(-24 157 158)"/>
      `);
    case 'ribbed_crew_socks':
      return g(`
        <path d="M126 82 L166 82 L166 178 L212 192 C226 196 226 220 206 222 L126 222 Z" fill="#3f3f46"/>
        <rect x="126" y="94" width="40" height="12" fill="#a1a1aa"/>
      `);
    case 'uv_hat_sleeves':
      return g(`
        <path d="M108 134 C108 92 212 92 212 134 L236 154 L84 154 Z" fill="#0284c7"/>
        <rect x="116" y="170" width="88" height="44" rx="12" fill="#bae6fd"/>
      `);
    case 'dry_shampoo_spray':
    case 'perfume_atomizers':
      return g(`
        <rect x="134" y="84" width="52" height="150" rx="16" fill="${c1}"/>
        <rect x="142" y="64" width="36" height="22" rx="6" fill="${c2}"/>
      `);
    case 'matte_claw_clips':
      return g(`
        <path d="M98 158 C98 104 222 104 222 158 L204 202 L116 202 Z" fill="#44403c"/>
      `);
    case 'minimal_white_backpack':
      return g(`
        <rect x="96" y="90" width="128" height="144" rx="34" fill="#ffffff" stroke="#334155" stroke-width="6"/>
        <rect x="114" y="156" width="92" height="62" rx="14" fill="#f1f5f9" stroke="#94a3b8" stroke-width="4"/>
      `);
    case 'titanium_eyeglasses':
      return g(`
        <rect x="78" y="130" width="70" height="52" rx="10" fill="none" stroke="#18181b" stroke-width="7"/>
        <rect x="172" y="130" width="70" height="52" rx="10" fill="none" stroke="#18181b" stroke-width="7"/>
        <line x1="148" y1="152" x2="172" y2="152" stroke="#18181b" stroke-width="6"/>
      `);
    case 'leather_moto_gloves':
      return g(`
        <path d="M114 218 L114 134 C114 114 132 114 132 134 L132 102 C132 84 150 84 150 102 L150 96 C150 78 168 78 168 96 L168 108 C168 90 186 90 186 108 L186 218 Z" fill="#27272a"/>
      `);

    // 数码轻奢
    case 'vinyl_turntable':
      return g(`
        <rect x="74" y="96" width="172" height="134" rx="18" fill="#18181b"/>
        <circle cx="148" cy="162" r="52" fill="#27272a" stroke="#d97706" stroke-width="4"/>
        <circle cx="148" cy="162" r="16" fill="#d97706"/>
        <line x1="216" y1="112" x2="188" y2="186" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round"/>
      `);
    case 'eink_ereader':
      return g(`
        <rect x="92" y="74" width="136" height="174" rx="16" fill="#334155"/>
        <rect x="106" y="88" width="108" height="136" rx="8" fill="#f8fafc"/>
        <line x1="120" y1="118" x2="200" y2="118" stroke="#64748b" stroke-width="4"/><line x1="120" y1="138" x2="192" y2="138" stroke="#64748b" stroke-width="4"/><line x1="120" y1="158" x2="176" y2="158" stroke="#64748b" stroke-width="4"/>
      `);
    case 'gan_wall_charger':
      return g(`
        <rect x="112" y="98" width="96" height="114" rx="20" fill="#1e293b"/>
        <rect x="134" y="72" width="12" height="26" fill="#cbd5e1"/><rect x="174" y="72" width="12" height="26" fill="#cbd5e1"/>
        <rect x="134" y="138" width="52" height="12" rx="6" fill="#38bdf8"/><rect x="134" y="162" width="52" height="12" rx="6" fill="#38bdf8"/>
      `);
    case 'magsafe_3in1_stand':
      return g(`
        <ellipse cx="160" cy="220" rx="68" ry="16" fill="#27272a"/>
        <line x1="160" y1="218" x2="160" y2="134" stroke="#71717a" stroke-width="12"/>
        <rect x="116" y="84" width="88" height="58" rx="14" fill="#6366f1"/>
      `);
    case 'mobius_silver_bracelets':
      return g(`
        <ellipse cx="144" cy="158" rx="52" ry="34" fill="none" stroke="#818cf8" stroke-width="10"/>
        <ellipse cx="176" cy="166" rx="52" ry="34" fill="none" stroke="#312e81" stroke-width="10"/>
      `);
    case 'black_glass_candle':
      return g(`
        <path d="M160 72 C148 92 152 106 160 110 C168 106 172 92 160 72 Z" fill="#f59e0b"/>
        <rect x="108" y="114" width="104" height="118" rx="18" fill="#18181b"/>
        <rect x="128" y="152" width="64" height="44" rx="6" fill="#fef3c7"/>
      `);
    case 'reed_diffuser_bottle':
      return g(`
        <line x1="142" y1="62" x2="156" y2="122" stroke="#78350f" stroke-width="5"/><line x1="178" y1="62" x2="164" y2="122" stroke="#78350f" stroke-width="5"/>
        <rect x="114" y="118" width="92" height="114" rx="22" fill="#ccfbf1" stroke="#0f766e" stroke-width="5"/>
      `);
    case 'fountain_pen_ink_box':
      return g(`
        <rect x="92" y="138" width="74" height="78" rx="12" fill="#1e293b"/>
        <rect x="128" y="168" width="38" height="24" fill="#38bdf8"/>
        <polygon points="204,76 226,184 214,224 198,184" fill="#334155"/>
      `);
    case 'hifi_iem_braided':
      return g(`
        <circle cx="122" cy="138" r="24" fill="#cbd5e1" stroke="#334155" stroke-width="5"/><circle cx="198" cy="138" r="24" fill="#cbd5e1" stroke="#334155" stroke-width="5"/>
        <path d="M122 162 Q160 226 198 162" fill="none" stroke="#94a3b8" stroke-width="6"/>
      `);
    case 'portable_ssd_drive':
      return g(`
        <rect x="96" y="94" width="128" height="136" rx="18" fill="#18181b"/>
        <rect x="118" y="138" width="84" height="16" rx="6" fill="#38bdf8"/>
        <text x="160" y="196" text-anchor="middle" font-size="18" font-weight="800" fill="#ffffff">1TB</text>
      `);
    case 'wood_bookshelf_speaker':
      return g(`
        <rect x="94" y="84" width="132" height="154" rx="16" fill="#78350f"/>
        <circle cx="160" cy="126" r="20" fill="#d97706"/><circle cx="160" cy="184" r="34" fill="#18181b" stroke="#d97706" stroke-width="5"/>
      `);
    case 'milanese_loop_band':
      return g(`
        <rect x="128" y="74" width="64" height="172" rx="32" fill="none" stroke="#3f3f46" stroke-width="14"/>
      `);
    case 'gear_astro_brooch':
      return g(`
        <circle cx="160" cy="160" r="56" fill="#312e81" stroke="#a5b4fc" stroke-width="6" stroke-dasharray="14 8"/>
        <circle cx="160" cy="160" r="22" fill="#818cf8"/>
      `);
    case 'wireless_lavalier_mic':
      return g(`
        <rect x="124" y="92" width="72" height="132" rx="20" fill="#18181b"/>
        <circle cx="160" cy="124" r="14" fill="#e11d48"/>
      `);
    case 'bath_salts_oil_set':
      return g(`
        <rect x="92" y="114" width="86" height="114" rx="18" fill="#fdf2f8" stroke="#be185d" stroke-width="4"/>
        <rect x="188" y="134" width="44" height="94" rx="14" fill="#f9a8d4"/>
      `);
    case 'magnetic_stylus_pen':
      return g(`
        <rect x="150" y="72" width="20" height="156" rx="10" fill="#334155" transform="rotate(24 160 150)"/>
      `);
    case 'veg_leather_cardholder':
      return g(`
        <rect x="78" y="106" width="164" height="112" rx="14" fill="#78350f"/>
        <rect x="96" y="124" width="128" height="28" rx="6" fill="#b45309"/>
      `);
    case 'tws_charging_case':
      return g(`
        <rect x="96" y="106" width="128" height="114" rx="34" fill="#ffffff" stroke="#0284c7" stroke-width="5"/>
        <line x1="96" y1="146" x2="224" y2="146" stroke="#94a3b8" stroke-width="3"/>
        <circle cx="160" cy="176" r="6" fill="#22c55e"/>
      `);
    case 'star_zircon_earcuff':
      return g(`
        <path d="M124 134 C124 92 204 92 204 160 C204 214 140 214 140 186" fill="none" stroke="#818cf8" stroke-width="14" stroke-linecap="round"/>
        <polygon points="196,136 204,154 222,160 204,166 196,184 188,166 170,160 188,154" fill="#ffffff"/>
      `);
    case 'monitor_light_bar':
      return g(`
        <rect x="66" y="108" width="188" height="20" rx="10" fill="#1e293b"/>
        <polygon points="82,128 238,128 268,218 52,218" fill="#fef08a" opacity="0.62"/>
      `);
    case 'waterless_diffuser':
      return g(`
        <rect x="116" y="92" width="88" height="142" rx="28" fill="#27272a"/>
        <circle cx="160" cy="142" r="20" fill="#14b8a6"/>
      `);
    case 'vertical_laptop_dock':
      return g(`
        <rect x="92" y="176" width="136" height="34" rx="10" fill="#94a3b8"/>
        <rect x="132" y="88" width="56" height="112" rx="10" fill="#475569"/>
      `);
    case 'tank_square_watch':
      return g(`
        <rect x="134" y="64" width="52" height="192" rx="8" fill="#78350f"/>
        <rect x="116" y="114" width="88" height="92" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="6"/>
        <line x1="160" y1="160" x2="160" y2="136" stroke="#18181b" stroke-width="4"/>
        <line x1="160" y1="160" x2="182" y2="160" stroke="#78350f" stroke-width="4"/>
      `);
    case 'tea_perfume_flacon':
      return g(`
        <rect x="116" y="104" width="88" height="132" rx="12" fill="#ccfbf1" stroke="#0f766e" stroke-width="5"/>
        <rect x="140" y="72" width="40" height="32" rx="4" fill="#334155"/>
        <rect x="128" y="136" width="64" height="58" rx="6" fill="#ffffff"/>
      `);
    case 'selfie_ring_tripod':
      return g(`
        <circle cx="160" cy="116" r="46" fill="none" stroke="#e11d48" stroke-width="10"/>
        <line x1="160" y1="162" x2="122" y2="232" stroke="#18181b" stroke-width="7"/>
        <line x1="160" y1="162" x2="198" y2="232" stroke="#18181b" stroke-width="7"/>
      `);
    case 'magsafe_clear_case':
      return g(`
        <rect x="112" y="76" width="96" height="168" rx="22" fill="#f4f4f5" stroke="#27272a" stroke-width="5"/>
        <circle cx="160" cy="158" r="24" fill="none" stroke="#71717a" stroke-width="6"/>
        <line x1="160" y1="190" x2="160" y2="206" stroke="#71717a" stroke-width="6" stroke-linecap="round"/>
      `);

    default:
      return g(`
        <rect x="92" y="96" width="136" height="136" rx="22" fill="${c1}"/>
        <circle cx="160" cy="164" r="36" fill="${c2}"/>
      `);
  }
}

export function buildShopProductSvgUrl(spec: SvgArtSpec): string {
  const kind = detectSpecificItemKind(spec);
  const shortTitle = escapeXml(spec.title.slice(0, 12));
  const safeBadge = escapeXml(spec.badge.slice(0, 8));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320">
    <defs>
      <linearGradient id="bg_${spec.idNum}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${spec.bg1}"/>
        <stop offset="100%" stop-color="${spec.bg2}"/>
      </linearGradient>
      <radialGradient id="rad_${spec.idNum}" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.88"/>
        <stop offset="100%" stop-color="${spec.c2}" stop-opacity="0.16"/>
      </radialGradient>
      <pattern id="grid_${spec.idNum}" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${spec.c1}" stroke-opacity="0.12" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="320" height="320" fill="url(#bg_${spec.idNum})"/>
    ${renderStageBackdrop(spec)}
    ${renderSpecificObject(kind, spec)}
    <rect x="18" y="18" width="92" height="22" rx="11" fill="#ffffff" fill-opacity="0.92"/>
    <text x="64" y="33" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800" fill="${spec.c1}">${safeBadge}</text>
    ${renderBrandStamp(spec.shopName, spec.c1)}
    <rect x="18" y="274" width="284" height="28" rx="10" fill="#ffffff" fill-opacity="0.9"/>
    <text x="160" y="292" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="800" fill="#18181b">${shortTitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
