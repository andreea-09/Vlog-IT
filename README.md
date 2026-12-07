Proiectul "Vlog IT" a fost o adevarata experienta.
Au fost momente in care ma intrebam daca voi reusi vreodata sa trec macar de frontend, dar si momente pline de extaz (cand dispareau in sfarsit erorile) si, bineinteles, momente pline de curiozitate in legatura 
cu diferitele elemente de cod. Astfel, prin dorinta de a cunoaste cat mai mult si prin ajutorul si sprijinul acordat de mentorul meu, Vlad Ciclosan, am reusit sa dobandesc si sa stapanesc o multitudine de cunostinte.

Pentru crearea acestui proiect m-am folosit de:
- Figma: pentru facilitarea dezvoltarii si crearii design-ului web
- Styling prin CSS
- Fonturile google
- Github
- Node.js: pentru rularea codului, folosindu-ma de un server
- MongoDB: pentru datele in format JSON
- MongoDB Compass (GUI): pentru a vizualiza si modifica datele mai usor
- Postman: pentru API-uri si pentru a vedea raspunsurile date de server
- Git: pentru a urmari modificarile facute in cod si pentru a ma intoarce la versiunile anterioare


Arhitectura proiectului:
-proba IT
    -.postman
    -backend ->server ul
    -frontend ->dezvoltata in react+vite
        -node_modules -> bibliotecile instalate folosindu ma de npm
        -public
        -src ->codul sursa
            -assets ->imaginile si iconitele
            -pages -> paginile principale ale aplicatiei
                -forgot-password ->pagina pt recuperarea parolei
                -login-page -> pagina de logare
                -profile-page ->pagina de profil a utilizatorului
                -sign-up ->pagina de inregistrare
            -App.css -> stilul css
            -App.jsx -> apelarea functiilor si gestionarea rutelor
            -index.css ->stiluri CSS globale aplicate in intreaga aplicatie
            -main.jsx -> confera aplicatiei sa foloseasca react-ul
            -.gitignore -> lista a fisierelor si folderelor
            -.oxlintrc.json -> fisierul pentru Oxlint
            -index.html -> sablonul principal al HTML-ului
            -package-lock.json
            -package.json -script urile rulate, precum npm run dev (porneste serverul local)
            -README.md -> documentatia
            -vite.config.js -> pentru bundler-ul vite
    -postman


In terminal, in bash:
- cd frontend: sa schimb directorul
    -npm run dev: sa pornesc serverul local
-cd backend: sa schimb directorul
    -npm run ViataDeCaine: sa pornesc serverul, cu un port
-pentru commit-uri
  -git config --global user.name "numele meu"
  -git config --global user.email "mailul meu"
  -git add .
  -git commit -m "commit"
  -git push
  -git push -u origin master


Codul:
Am inceput cu frontend-ul: am creat pagina de inceput cu signup-page ul.
Pe fundal, am adaugat imagine avute pe Figma, insa am ales sa il personalizez prin o poza cu o pisicuta la calculator :]

Dupa aceea am fost introdusa in backend: am creat un server care sa ruleze continuu si am creat rutele pentru a putea naviga pe mai multe pagini signup -> login (-> forgot-password) -> profile page,
in care apar video-urile si informatiile utilizatorului (numele sau, numarul de subscribe-uri si optiunea de editarea profilului). In plus, prin server, am putut tine minte informatiile introduse de
utilizator (precum numele, telefonul, mailul, parola) si puteau si observate in consola (comdada Ctr+Shift+J).

Of course ca am intampinat si probleme (multe chiar :]] ), dar am reusit sa le rezolv atat documentandu-ma, cat si intreband si cerand sfaturi. Cateva probleme au fost:
- cand nu puteam testa codul si credeam ca l am facut praf, dar , de fapt, nu pornisem server ul local (aici eram la inceput de tot)
- cand ma luptam sa adaug un header pe pagina de sign up si nu stiam ca trebuia sa mai fac un container (si aici eram la inceput de tot :] )
- sau cand nu puteam accesa slot-urile de full name, phone si mail, intrucat era un container deasupra lor si ma bloca
In final, am inteles ca cel mai bine este sa ceri ajutorul, sa comunici si sa tin minte ca toata lumea a avut un inceput in orice. Nimeni nu se naste invatat si fiecare eroare sau blocaj trebuie privit
ca pe o oprtunitate de invatare.

Desi aceasta proba a luat sfarsit, mai mult ca sigur voi continua cu dezvolatare acestui proiect:
- posibilitatea de a incarca videoclip uri
- functionalitatea completa a butoanelor: edit profile, create post, filters
- implementarea cautarii video urilor (search)

In fila pentru proba scrie astfel : "și dacă doriți, să menționați ce ați învățat de-a lungul acestei perioade de 3 săptămâni".
Sa spun onest, eu am invatat totul aici :)) Am venit de la liceu cu niste cunostinte oarecum banale, putin practice, iar aici am reusit sa invat, sa ma dezvolt si imi regasesc dorinta de a inventa, de a crea
si de a pune un zambet pe fata oricui prin mici idei creative (fac referire la poza cu pisica :] )

Mult succes la rezolvat bug-uri, cafele si energizante cat mai multe si sper sa ne auzim cat mai curand cu vesti bune <3
Numai bile! 
-Andreea
