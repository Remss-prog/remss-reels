// Content for the 5 REMSS Reels. Durations in seconds.
module.exports = [
  {
    name: 'remss_steps',
    scenes: [
      { type: 'hook', icon: 'home', dur: 3.6, title: ['Անվտանգ տուն', { g: '4 քայլում' }], sub: 'Ահա թե ինչպես ենք աշխատում' },
      { type: 'point', num: '1', icon: 'chat', pill: 'ՔԱՅԼ 1', dur: 3.4, title: ['Գրում կամ', 'զանգում եք'], sub: 'Պատմում եք՝ ինչ է պետք պաշտպանել' },
      { type: 'point', num: '2', icon: 'pin', pill: 'ՔԱՅԼ 2', dur: 3.4, title: ['Մասնագետը', 'գալիս է տեղում'], sub: 'Զննում և չափագրում ենք տարածքը' },
      { type: 'point', num: '3', icon: 'doc', pill: 'ՔԱՅԼ 3', dur: 3.4, title: ['Ստանում եք', 'գնառաջարկ'], sub: 'Ընտրում եք ձեզ հարմար տարբերակը' },
      { type: 'point', num: '4', icon: 'tools', pill: 'ՔԱՅԼ 4', dur: 3.4, title: ['Տեղադրում և', 'կարգավորում'], sub: 'Համակարգն աշխատում է, իսկ դուք՝ հանգիստ եք' },
      { type: 'cta', dur: 5.2, text: 'Սկսեք առաջին քայլից՝', button: 'ԶԱՆԳԵՔ', after: 'Խորհրդատվությունն անվճար է' },
    ],
  },
  {
    name: 'remss_thieves',
    scenes: [
      { type: 'hook', icon: 'eye', dur: 3.6, title: ['Գողը նախ', { g: 'ուսումնասիրում' }, 'է ձեր տունը'], sub: '3 բան, որ նա ստուգում է' },
      { type: 'point', num: '1', icon: 'cameraOff', bad: true, pill: 'ՆՇԱՆ 1', dur: 3.2, title: ['Տեսախցիկ չկա'], sub: 'Ոչ ոք չի տեսնի, ոչ ոք չի ապացուցի' },
      { type: 'point', num: '2', icon: 'moon', bad: true, pill: 'ՆՇԱՆ 2', dur: 3.2, title: ['Մուտքը մութ է'], sub: 'Մթության մեջ աննկատ մնալը հեշտ է' },
      { type: 'point', num: '3', icon: 'key', bad: true, pill: 'ՆՇԱՆ 3', dur: 3.2, title: ['Հին փական'], sub: 'Ամենահեշտ թիրախը' },
      { type: 'list', icon: 'shield', dur: 5.0, small: 'Լուծումը՝', title: 'Remss-ի հետ', items: ['Գիշերային տեսախցիկներ', 'Դիտում հեռախոսից', 'Խելացի փական', 'Տեսադամաֆոն'] },
      { type: 'cta', dur: 5.2, text: 'Գրեք մեկնաբանություններում', button: 'ԱՆՎՏԱՆԳ ՏՈՒՆ', after: 'և մենք կկապվենք ձեզ հետ' },
    ],
  },
  {
    name: 'remss_choose_camera',
    scenes: [
      { type: 'hook', icon: 'camera', dur: 3.6, title: ['Տեսախցի՞կ', 'եք գնում', { g: 'Նախ դիտեք սա' }], sub: '4 բան, որ պետք է ստուգել' },
      { type: 'point', num: '1', icon: 'hd', pill: 'ԿԵՏ 1', dur: 3.3, title: ['Որակ՝', '4 ՄՊ և ավելի'], sub: 'Որ դեմքն ու համարանիշը կարդացվեն' },
      { type: 'point', num: '2', icon: 'moon', pill: 'ԿԵՏ 2', dur: 3.3, title: ['Գիշերային', 'տեսողություն'], sub: 'Ամենավտանգավոր ժամերը մութ են' },
      { type: 'point', num: '3', icon: 'drop', pill: 'ԿԵՏ 3', dur: 3.3, title: ['Պաշտպանություն', 'IP67'], sub: 'Անձրևի, ձյան և փոշու դեմ' },
      { type: 'point', num: '4', icon: 'phone', pill: 'ԿԵՏ 4', dur: 3.3, title: ['Դիտում', 'հեռախոսից'], sub: 'Ձեր տունը՝ ձեր գրպանում' },
      { type: 'cta', dur: 5.2, text: 'Չգիտե՞ք՝ որն ընտրել։<br>Գրեք մեկնաբանություններում', button: 'ՏԵՍԱԽՑԻԿ', after: 'Խորհրդատվությունն անվճար է' },
    ],
  },
  {
    name: 'remss_people_counter',
    scenes: [
      { type: 'hook', icon: 'people', dur: 3.6, title: ['Քանի՞ հաճախորդ', { g: 'մտավ այսօր' }, 'ձեր խանութ'], sub: 'Իսկ քանի՞սը գնեցին' },
      { type: 'point', icon: 'x', bad: true, pill: 'ԽՆԴԻՐԸ', dur: 3.4, title: ['Աչքաչափով', 'եք հաշվում'], sub: 'Ու չգիտեք՝ գովազդն աշխատում է, թե ոչ' },
      { type: 'list', icon: 'camera', dur: 5.2, small: 'Լուծումը՝', title: 'Մարդ հաշվող տեսախցիկ', items: ['Այցելուների ճշգրիտ թիվը', 'Ամենածանրաբեռնված ժամերը', 'Համեմատություն ըստ օրերի', 'Տվյալները՝ հեռախոսում'] },
      { type: 'point', icon: 'chart', pill: 'ԱՐԴՅՈՒՆՔԸ', dur: 3.4, title: ['Որոշումներ՝', { g: 'թվերով' }], sub: 'Աշխատակիցներ՝ ճիշտ ժամերին' },
      { type: 'cta', dur: 5.2, text: 'Գրեք մեկնաբանություններում', button: 'ՀԱՇՎԻՉ', after: 'և կուղարկենք գինն ու մանրամասները' },
    ],
  },
  {
    name: 'remss_turnstile',
    scenes: [
      { type: 'hook', icon: 'gate', dur: 3.6, title: ['Ո՞վ է մտնում', { g: 'ձեր տարածք' }], sub: 'Եվ ե՞րբ' },
      { type: 'point', icon: 'x', bad: true, pill: 'ԱՅՍՕՐ', dur: 3.4, title: ['Պահակ և', 'թղթե մատյան'], sub: 'Սխալներ և անվերահսկելի մուտք' },
      { type: 'list', icon: 'shield', dur: 5.2, small: 'Մուտքի վերահսկում՝', title: 'տուրնիկետով', items: ['Քարտ կամ չիպ', 'Դեմքի ճանաչում', 'QR կոդ', 'Մուտքերի պատմությունը'] },
      { type: 'point', icon: 'tools', pill: 'REMSS', dur: 3.6, title: ['Նախագծումից', { g: 'մինչև գործարկում' }], sub: 'Չափագրում, մոնտաժ, կարգավորում' },
      { type: 'cta', dur: 5.2, text: 'Գրեք մեկնաբանություններում', button: 'ՏՈՒՐՆԻԿԵՏ', after: 'և կուղարկենք գինն ու մանրամասները' },
    ],
  },
];
