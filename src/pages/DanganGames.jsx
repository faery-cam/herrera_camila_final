import { useEffect } from "react";

export default function () {

    //título de la pagina en pestaña del navegador
    useEffect(() => {
        document.title = "Juegos de Danganronpa";
    }, []);

    return (

        <>
            <h2>Videojuegos de la franquicia</h2>

            <p>La franquicia Danganronpa cuenta con títulos principales, spin-offs y proyectos derivados que expanden su universo narrativo y experimental en distintos géneros.</p>

            <h3>Serie principal:</h3>
            <ul>
                <li>Danganronpa: Trigger Happy Havoc (2010)</li>
                <li>Danganronpa 2: Goodbye Despair (2012)</li>
                <li>Danganronpa V3: Killing Harmony (2017)</li>
            </ul>

            <h3>Spin-offs:</h3>
            <ul>
                <li>Danganronpa S: Ultimate Summer Camp (2021)</li>
                <li>Danganronpa 2x2 (2026)</li>
            </ul>

            <h3>Otros:</h3>

            <ul>
                <li>Alter Ego (2012)</li>
                <li>Danganronpa: Monokuma Strikes Back (2012)</li>
                <li>Danganronpa Another Episode: Ultra Despair Girls (2014)</li>
                <li>Danganronpa: Unlimited Battle (2015)</li>
                <li>Cyber Danganronpa VR: The Class Trial (2016)</li>
                <li>Kirigiri Sou (2016)</li>
            </ul>


        </>

        /*
        FICHAS TÉCNICAS

TRIGGER HAPPY HAVOC
Kanji: ダンガンロンパ 希望の学園と絶望の高校生
Rōmaji: Dangan Ronpa: Kibō no Gakuen to Zetsubō no Kōkōsei
Translation: Dangan Ronpa: Academy of Hope and High School Students of Despair
Release Date: NOV 25, 2010
Writer: Kazutaka Kodaka
Artist: Rui Komatsuzaki
Producer: Yuichiro Saito
Composer: Masafumi Takada
Developer: Spike (PSP), Spike Chunsoft (post-2012), Abstraction Games (PC)
Platform(s): PSP, iOS, Android, PS Vita, Microsoft Windows, OS X, Linux, PS4, PS5, Nintendo Switch, Xbox One, Xbox Series S/X, Windows 10.

2: GOODBYE DESPAIR
Kanji: スーパーダンガンロンパ2 さよなら絶望学園
Rōmaji: Sūpā Dangan Ronpa 2: Sayonara Zetsubō Gakuen
Translation: Super Dangan Ronpa 2: Farewell Despair Academy
Release Date: JUL 26, 2012
Writer: Kazutaka Kodaka
Artist: Rui Komatsuzaki
Producer: Yoshinori Terasawa, Yuichiro Saito
Composer: Masafumi Takada
Developer: Spike Chunsoft
Abstraction Games (PC port)
Platform(s): PSP, PS Vita, Microsoft Windows, OS X, Linux, PS4, iOS, Android, PS5, Nintendo Switch, Xbox Series X/S

V3: KILLING HARMONY
Kanji: ニューダンガンロンパV3 みんなのコロシアイ新学期
Rōmaji: New Dangan Ronpa V3: Minna no Koroshiai Shin Gakki
Translation: New Dangan Ronpa V3: Everyone's New Semester of Killing
Release Date: JAN 12, 2017
Writer: Kazutaka Kodaka, Takekuni Kitayama
Artist: Rui Komatsuzaki
Composer: Masafumi Takada
Developer: Spike Chunsoft
Platform(s): PS Vita, PS4, Steam (PC), iOS, Android, Nintendo Switch, Xbox One, Xbox Series X/S, PS5 (backwards compatible), Nintendo Switch 2 (backwards compatible)

2X2
Kanji: スーパーダンガンロンパ２×２
Rōmaji: Sūpā Dangan Ronpa 2x2
Translation: Super Dangan Ronpa 2x2
Release Date: 2026
Writer: Yoichiro Koizumi (Scenario)
Kazutaka Kodaka (Supervisor, Original Concept and Trick Ideas)
Takekuni Kitayama (Original Concept and Trick Ideas)
Artist: Rui Komatsuzaki
Producer: Spike Chunsoft (Planning and Production)
Composer: Masafumi Takada, Jun Fukuda
Developer: Gemdrops
Platform(s): PlayStation 5, Xbox Series, Nintendo Switch, Nintendo Switch 2, Microsoft Windows

ANPTHER EPISODE: ULTRA DESPAIR GIRLS
Kanji: 絶対絶望少女 ダンガンロンパ Another Episode
Rōmaji: Zettai Zetsubō Shōjo Dangan Ronpa Another Episode
Translation: Absolute Despair Girls: Dangan Ronpa Another Episode
Release Date:  SEP 25, 2014
Writer: Kazutaka Kodaka
Artist: Rui Komatsuzaki
Producer: Yoshinori Terasawa, Yuichiro Saito
Composer: Masafumi Takada
Developer: Spike Chunsoft
Platform(s): PS Vita, Microsoft Windows, PS4, PS5

S: ULTIMATE SUMMER CAMP
Kanji: ハッピーダンガンロンパＳ 超高校級の南国サイコロ合宿
Rōmaji: Happī Dangan Ronpa S: Chō Kōkō-kyū no Nangoku Saikoro Gasshuku
Translation: Happy Dangan Ronpa S: Super High School Level Tropical Dice Training Camp
Release Date: NOV 04 2021
Writer: Satomi Hachimura
Director: Shun Sasaki
Artist: Rui Komatsuzaki
Composer: Masafumi Takada
Developer: Spike Chunsoft
Platform(s): Nintendo Switch, PlayStation 4, PlayStation 5, Steam (PC), iOS, Android

///////////////// OTHERS

Danganronpa: Monokuma no Gyakushū
Kanji ダンガン ロンパ: モノクマ の 逆襲
Rōmaji Danganronpa: Monokuma no Gyakushū
Translation:  Danganronpa: Monokuma Strikes Back
Release Date: MAY 23, 2012
Writer: Kazutaka Kodaka
Developer: Spike Chunsoft
Platform(s): iOS, Android

Danganronpa: Unlimited Battle
Kanji: ダンガンロンパ -Unlimited Battle-
Rōmaji: Danganronpa -Unlimited Battle-
Release Date: JAN 7, 2015
Developer: Spike Chunsoft
Platform(s): iOS, Android

Alter Ego (App)
Kanji: アルターエゴ
Rōmaji: Arutā Ego
Translation: Alter Ego
Release Date: MAY 23, 2012
Developer: Spike Chunsoft
Platform(s): iOS, Android

Cyber Danganronpa VR The Class Trial
Kanji: サイバーダンガンロンパVR 学級裁判
Rōmaji: Saibā Danganronpa VR Gakkyū Saiban
Release Date: OCT 13, 2016
Writer: Kazutaka Kodaka
Developer: Spike Chunsoft
Platform(s): PlayStation 4

Kirigiriso
Kanji: 霧切 草
Rōmaji: Kirigiri Sō
Release Date: 25, 2016
Writer: Takekuni Kitayama
Artist: Rui Komatsuzaki
Platform(s): PC
        
        */

    )

}