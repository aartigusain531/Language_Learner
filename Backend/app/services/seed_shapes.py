from app.services.vocabulary_db import get_db
from app.services.supported_languages import LANGUAGE_CODES

SUBCATEGORY_ID = "shapes"
CATEGORY_ID = "basic_vocabulary"

FREE_SHAPES = {
    "Circle", "Square", "Triangle", "Rectangle", "Oval",
    "Star", "Heart", "Diamond", "Line", "Semicircle",
    "Cube", "Sphere", "Cone", "Cylinder", "Pyramid",
    "Arrow", "Cross", "Crescent", "Ring", "Hexagon"
}

SHAPES = [
    ("Circle", "A perfectly round flat shape.", {"en":("Circle",""),"es":("círculo",""),"fr":("cercle",""),"ja":("円","en"),"de":("Kreis",""),"ko":("원","won"),"it":("cerchio",""),"hi":("वृत्त","vritt"),"th":("วงกลม","wong klom"),"nl":("cirkel","")}),
    ("Square", "A shape with four equal sides.", {"en":("Square",""),"es":("cuadrado",""),"fr":("carré",""),"ja":("正方形","seihoukei"),"de":("Quadrat",""),"ko":("정사각형","jeongsagakhyeong"),"it":("quadrato",""),"hi":("वर्ग","varg"),"th":("สี่เหลี่ยมจัตุรัส","si liam chat tu rat"),"nl":("vierkant","")}),
    ("Triangle", "A shape with three sides.", {"en":("Triangle",""),"es":("triángulo",""),"fr":("triangle",""),"ja":("三角形","sankakkei"),"de":("Dreieck",""),"ko":("삼각형","samgakhyeong"),"it":("triangolo",""),"hi":("त्रिभुज","tribhuj"),"th":("สามเหลี่ยม","sam liam"),"nl":("driehoek","")}),
    ("Rectangle", "A shape with four right angles.", {"en":("Rectangle",""),"es":("rectángulo",""),"fr":("rectangle",""),"ja":("長方形","chouhoukei"),"de":("Rechteck",""),"ko":("직사각형","jiksagakhyeong"),"it":("rettangolo",""),"hi":("आयत","aayat"),"th":("สี่เหลี่ยมผืนผ้า","si liam phuen pha"),"nl":("rechthoek","")}),
    ("Oval", "A rounded, elongated shape.", {"en":("Oval",""),"es":("óvalo",""),"fr":("ovale",""),"ja":("楕円","daen"),"de":("Oval",""),"ko":("타원","tawon"),"it":("ovale",""),"hi":("अंडाकार","andaakar"),"th":("วงรี","wong ri"),"nl":("ovaal","")}),
    ("Star", "A shape with pointed tips.", {"en":("Star",""),"es":("estrella",""),"fr":("étoile",""),"ja":("星形","hoshigata"),"de":("Stern",""),"ko":("별 모양","byeol moyang"),"it":("stella",""),"hi":("तारा","taara"),"th":("รูปดาว","rup dao"),"nl":("ster","")}),
    ("Heart", "A shape commonly used to represent love.", {"en":("Heart",""),"es":("corazón",""),"fr":("cœur",""),"ja":("ハート","haato"),"de":("Herz",""),"ko":("하트","hateu"),"it":("cuore",""),"hi":("दिल का आकार","dil ka aakaar"),"th":("รูปหัวใจ","rup hua chai"),"nl":("hart","")}),
    ("Diamond", "A four-sided diamond-shaped figure.", {"en":("Diamond",""),"es":("rombo",""),"fr":("losange",""),"ja":("ひし形","hishigata"),"de":("Raute",""),"ko":("마름모","mareummo"),"it":("rombo",""),"hi":("समचतुर्भुज","samchaturbhuj"),"th":("รูปสี่เหลี่ยมขนมเปียกปูน",""),"nl":("ruit","")}),
    ("Line", "A straight mark extending in two directions.", {"en":("Line",""),"es":("línea",""),"fr":("ligne",""),"ja":("線","sen"),"de":("Linie",""),"ko":("선","seon"),"it":("linea",""),"hi":("रेखा","rekha"),"th":("เส้น","sen"),"nl":("lijn","")}),
    ("Semicircle", "Half of a circle.", {"en":("Semicircle",""),"es":("semicírculo",""),"fr":("demi-cercle",""),"ja":("半円","han'en"),"de":("Halbkreis",""),"ko":("반원","banwon"),"it":("semicerchio",""),"hi":("अर्धवृत्त","ardhvritt"),"th":("ครึ่งวงกลม","khrueng wong klom"),"nl":("halve cirkel","")}),
    ("Cube", "A solid with six equal square faces.", {"en":("Cube",""),"es":("cubo",""),"fr":("cube",""),"ja":("立方体","rippoutai"),"de":("Würfel",""),"ko":("정육면체","jeongyukmyeonche"),"it":("cubo",""),"hi":("घन","ghan"),"th":("ลูกบาศก์","luk ba-sak"),"nl":("kubus","")}),
    ("Sphere", "A perfectly round three-dimensional solid.", {"en":("Sphere",""),"es":("esfera",""),"fr":("sphère",""),"ja":("球","kyuu"),"de":("Kugel",""),"ko":("구","gu"),"it":("sfera",""),"hi":("गोला","gola"),"th":("ทรงกลม","song klom"),"nl":("bol","")}),
    ("Cone", "A solid with a circular base and pointed top.", {"en":("Cone",""),"es":("cono",""),"fr":("cône",""),"ja":("円錐","ensui"),"de":("Kegel",""),"ko":("원뿔","wonppul"),"it":("cono",""),"hi":("शंकु","shanku"),"th":("ทรงกรวย","song kruai"),"nl":("kegel","")}),
    ("Cylinder", "A solid with two circular ends.", {"en":("Cylinder",""),"es":("cilindro",""),"fr":("cylindre",""),"ja":("円柱","enchuu"),"de":("Zylinder",""),"ko":("원기둥","wongidung"),"it":("cilindro",""),"hi":("बेलन","belan"),"th":("ทรงกระบอก","song krabok"),"nl":("cilinder","")}),
    ("Pyramid", "A solid with a polygon base and triangular sides.", {"en":("Pyramid",""),"es":("pirámide",""),"fr":("pyramide",""),"ja":("角錐","kakusui"),"de":("Pyramide",""),"ko":("각뿔","gakppul"),"it":("piramide",""),"hi":("पिरामिड","pyramid"),"th":("พีระมิด","phi-ra-mit"),"nl":("piramide","")}),
    ("Arrow", "A line with a pointed end.", {"en":("Arrow",""),"es":("flecha",""),"fr":("flèche",""),"ja":("矢印","yajirushi"),"de":("Pfeil",""),"ko":("화살표","hwasalpyo"),"it":("freccia",""),"hi":("तीर","teer"),"th":("ลูกศร","luk son"),"nl":("pijl","")}),
    ("Cross", "Two lines that intersect at right angles.", {"en":("Cross",""),"es":("cruz",""),"fr":("croix",""),"ja":("十字","juuji"),"de":("Kreuz",""),"ko":("십자가","sipjaga"),"it":("croce",""),"hi":("क्रॉस","cross"),"th":("เครื่องหมายบวก",""),"nl":("kruis","")}),
    ("Crescent", "A curved shape like a thin moon.", {"en":("Crescent",""),"es":("creciente",""),"fr":("croissant",""),"ja":("三日月","mikazuki"),"de":("Sichelmond",""),"ko":("초승달","choseungdal"),"it":("falce",""),"hi":("अर्धचंद्र","ardhchandra"),"th":("พระจันทร์เสี้ยว",""),"nl":("sikkelmaan","")}),
    ("Ring", "A circular band or outline.", {"en":("Ring",""),"es":("anillo",""),"fr":("anneau",""),"ja":("輪","wa"),"de":("Ring",""),"ko":("고리","gori"),"it":("anello",""),"hi":("छल्ला","chhalla"),"th":("วงแหวน","wong waen"),"nl":("ring","")}),
    ("Hexagon", "A polygon with six sides.", {"en":("Hexagon",""),"es":("hexágono",""),"fr":("hexagone",""),"ja":("六角形","rokkakkei"),"de":("Sechseck",""),"ko":("육각형","yukgakhyeong"),"it":("esagono",""),"hi":("षट्भुज","shatbhuj"),"th":("รูปหกเหลี่ยม","rup hok liam"),"nl":("zeshoek","")}),
    ("Pentagon", "A polygon with five sides.", {"en":("Pentagon",""),"es":("pentágono",""),"fr":("pentagone",""),"ja":("五角形","gokakkei"),"de":("Fünfeck",""),"ko":("오각형","ogakhyeong"),"it":("pentagono",""),"hi":("पंचभुज","panchbhuj"),"th":("รูปห้าเหลี่ยม","rup ha liam"),"nl":("vijfhoek","")}),
    ("Octagon", "A polygon with eight sides.", {"en":("Octagon",""),"es":("octágono",""),"fr":("octogone",""),"ja":("八角形","hachikakkei"),"de":("Achteck",""),"ko":("팔각형","palgakhyeong"),"it":("ottagono",""),"hi":("अष्टभुज","ashtbhuj"),"th":("รูปแปดเหลี่ยม","rup paet liam"),"nl":("achthoek","")}),
    ("Nonagon", "A polygon with nine sides.", {"en":("Nonagon",""),"es":("nonágono",""),"fr":("ennéagone",""),"ja":("九角形","kyuukakkei"),"de":("Neuneck",""),"ko":("구각형","gugakhyeong"),"it":("ennagono",""),"hi":("नवभुज","navbhuj"),"th":("รูปเก้าเหลี่ยม","rup kao liam"),"nl":("negenhoek","")}),
    ("Decagon", "A polygon with ten sides.", {"en":("Decagon",""),"es":("decágono",""),"fr":("décagone",""),"ja":("十角形","jukkakkei"),"de":("Zehneck",""),"ko":("십각형","sipgakhyeong"),"it":("decagono",""),"hi":("दशभुज","dashbhuj"),"th":("รูปสิบเหลี่ยม","rup sip liam"),"nl":("tienhoek","")}),
    ("Rhombus", "A quadrilateral with four equal sides.", {"en":("Rhombus",""),"es":("rombo",""),"fr":("losange",""),"ja":("菱形","hishigata"),"de":("Raute",""),"ko":("마름모","mareummo"),"it":("rombo",""),"hi":("समचतुर्भुज","samchaturbhuj"),"th":("สี่เหลี่ยมขนมเปียกปูน",""),"nl":("ruit","")}),
    ("Trapezoid", "A quadrilateral with one pair of parallel sides.", {"en":("Trapezoid",""),"es":("trapecio",""),"fr":("trapèze",""),"ja":("台形","daikei"),"de":("Trapez",""),"ko":("사다리꼴","sadarikkol"),"it":("trapezio",""),"hi":("समलंब","samalamb"),"th":("สี่เหลี่ยมคางหมู",""),"nl":("trapezium","")}),
    ("Parallelogram", "A quadrilateral with two pairs of parallel sides.", {"en":("Parallelogram",""),"es":("paralelogramo",""),"fr":("parallélogramme",""),"ja":("平行四辺形","heikoushihenkei"),"de":("Parallelogramm",""),"ko":("평행사변형","pyeonghaengsabyeonhyeong"),"it":("parallelogramma",""),"hi":("समांतर चतुर्भुज","samaantar chaturbhuj"),"th":("สี่เหลี่ยมด้านขนาน",""),"nl":("parallellogram","")}),
    ("Prism", "A solid with matching polygon bases.", {"en":("Prism",""),"es":("prisma",""),"fr":("prisme",""),"ja":("角柱","kakuchuu"),"de":("Prisma",""),"ko":("각기둥","gakgidung"),"it":("prisma",""),"hi":("प्रिज्म","prism"),"th":("ปริซึม","prism"),"nl":("prisma","")}),
    ("Torus", "A ring-shaped three-dimensional solid.", {"en":("Torus",""),"es":("toro",""),"fr":("tore",""),"ja":("トーラス","toorasu"),"de":("Torus",""),"ko":("토러스","toroseu"),"it":("toro",""),"hi":("टोरस","torus"),"th":("ทรงโดนัท","song donut"),"nl":("torus","")}),
    ("Ellipsoid", "A three-dimensional oval-like solid.", {"en":("Ellipsoid",""),"es":("elipsoide",""),"fr":("ellipsoïde",""),"ja":("楕円体","daentai"),"de":("Ellipsoid",""),"ko":("타원체","tawonche"),"it":("ellissoide",""),"hi":("दीर्घवृत्ताभ","dirghvrittabh"),"th":("ทรงรี","song ri"),"nl":("ellipsoïde","")}),
    ("Dodecahedron", "A solid with twelve pentagonal faces.", {"en":("Dodecahedron",""),"es":("dodecaedro",""),"fr":("dodécaèdre",""),"ja":("十二面体","juunimentai"),"de":("Dodekaeder",""),"ko":("십이면체","sibimyeonche"),"it":("dodecaedro",""),"hi":("द्वादशफ़लक","dwadashfalak"),"th":("ทรงสิบสองหน้า",""),"nl":("dodecaëder","")}),
    ("Icosahedron", "A solid with twenty triangular faces.", {"en":("Icosahedron",""),"es":("icosaedro",""),"fr":("icosaèdre",""),"ja":("二十面体","nijuu mentai"),"de":("Ikosaeder",""),"ko":("이십면체","isipmyeonche"),"it":("icosaedro",""),"hi":("बीसफलक","beesfalak"),"th":("ทรงยี่สิบหน้า",""),"nl":("icosaëder","")}),
]

def main():
    if len(SHAPES) != 32 or len(FREE_SHAPES) != 20:
        raise ValueError(f"Unexpected shape counts: {len(SHAPES)} total, {len(FREE_SHAPES)} free")

    conn = get_db()
    try:
        subcategory = conn.execute(
            "SELECT topic_id FROM vocabulary_subcategories WHERE id = ?",
            (SUBCATEGORY_ID,)
        ).fetchone()
        if not subcategory or subcategory["topic_id"] != CATEGORY_ID:
            raise ValueError("Shapes subcategory is missing or has an unexpected parent topic")

        added = skipped = reused = 0
        expected = set(LANGUAGE_CODES)

        for english_word, meaning, translations in SHAPES:
            if set(translations) != expected:
                raise ValueError(f"Language mismatch for {english_word}")

            tier = "free" if english_word in FREE_SHAPES else "premium"
            level = "A1" if tier == "free" else "A2"

            existing = conn.execute(
                "SELECT id, subcategory_id FROM vocabulary_concepts WHERE LOWER(english_word)=LOWER(?)",
                (english_word,)
            ).fetchone()

            if existing:
                concept_id = existing["id"]
                if existing["subcategory_id"] == SUBCATEGORY_ID:
                    skipped += 1
                else:
                    reused += 1
                conn.execute(
                    "UPDATE vocabulary_concepts SET category_id=?, subcategory_id=?, access_tier=?, cefr_level=?, english_meaning=? WHERE id=?",
                    (CATEGORY_ID, SUBCATEGORY_ID, tier, level, meaning, concept_id)
                )
            else:
                cur = conn.execute(
                    """INSERT INTO vocabulary_concepts
                    (english_word, english_meaning, category_id, subcategory_id, cefr_level, access_tier)
                    VALUES (?, ?, ?, ?, ?, ?)""",
                    (english_word, meaning, CATEGORY_ID, SUBCATEGORY_ID, level, tier)
                )
                concept_id = cur.lastrowid
                added += 1

            for code, (word, romanization) in translations.items():
                conn.execute(
                    """INSERT INTO vocabulary_localizations
                    (concept_id, language_code, word, romanization)
                    VALUES (?, ?, ?, ?)
                    ON CONFLICT(concept_id, language_code) DO UPDATE SET
                    word=excluded.word, romanization=excluded.romanization""",
                    (concept_id, code, word, romanization)
                )

        conn.commit()
        print(f"Shapes added: {added}; already present: {skipped}; reused: {reused}")
        print("Shape counts:", [dict(r) for r in conn.execute(
            "SELECT access_tier, COUNT(*) AS count FROM vocabulary_concepts WHERE subcategory_id=? GROUP BY access_tier",
            (SUBCATEGORY_ID,)
        )])
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()

if __name__ == "__main__":
    main()
