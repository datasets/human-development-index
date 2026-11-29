# Fact check: human-development-index

Claim (README "What stands out"): In HDR 2025's series, the HDI fell in 128 of 192 countries (with values for both years) in 2020 and in 84 of 192 in 2021; in no other year 1991-2023 did it fall in more than 29 countries (1992, of 141); in 2023 it fell in 11. World HDI: 0.745 (2019), 0.742 (2020), 0.742 (2021), 0.752 (2022), 0.756 (2023). In 2023 Iceland was highest (0.972) and South Sudan lowest (0.388). PACK.md also uses: countries with a fall each year (fellByYear; minimum 6 in 2007, 23 in 2022); very high group 0.797 (1990) to 0.914 (2023); low group 0.346 (1990), 0.507 (2019), 0.515 (2023); 193 countries with a 2023 HDI; 51,089 rows.

"Fell" means the published three-decimal value is strictly lower than the previous year's; only `entity_type` = country rows, only countries with a value in both years.

Recompute (run in the dataset root):

```sh
node -e 'const L=require("fs").readFileSync("data/hdi.csv","utf8").trim().split("\n").slice(1).map(l=>{const m=l.match(/^([^,]*),("(?:[^"]|"")*"|[^,]*),([^,]*),([^,]*),([^,]*),([^,]*)$/);return{iso3:m[1],country:m[2].replace(/^"|"$/g,""),type:m[3],year:+m[4],ind:m[5],v:+m[6]}});const H=L.filter(x=>x.ind=="hdi");const g=new Map(H.map(x=>[x.iso3+"|"+x.year,x.v]));const C=[...new Set(H.filter(x=>x.type=="country").map(x=>x.iso3))];const fell={};for(let y=1991;y<=2023;y++){let n=0,f=0;for(const c of C){const a=g.get(c+"|"+(y-1)),b=g.get(c+"|"+y);if(a!==undefined&&b!==undefined){n++;if(b<a)f++}}fell[y]=[f,n]}const other=Object.entries(fell).filter(([y])=>y!="2020"&&y!="2021").sort((a,b)=>b[1][0]-a[1][0])[0];const l=H.filter(x=>x.type=="country"&&x.year==2023).sort((a,b)=>b.v-a.v);console.log(JSON.stringify({fell2020:fell[2020],fell2021:fell[2021],fell2023:fell[2023],maxOtherYear:other,world:[2019,2020,2021,2022,2023].map(y=>[y,g.get("ZZK.WORLD|"+y)]),top2023:l.slice(0,3).map(x=>[x.country,x.v]),bottom2023:l.slice(-2).map(x=>[x.country,x.v]),countries2023:l.length,vhhd:[1990,2023].map(y=>g.get("ZZA.VHHD|"+y)),lhd:[1990,2019,2023].map(y=>g.get("ZZD.LHD|"+y)),rows:L.length,fellByYear:Object.fromEntries(Object.entries(fell).map(([y,v])=>[y,v[0]]))}))'
```

Output:

```
{"fell2020":[128,192],"fell2021":[84,192],"fell2023":[11,192],"maxOtherYear":["1992",[29,141]],"world":[[2019,0.745],[2020,0.742],[2021,0.742],[2022,0.752],[2023,0.756]],"top2023":[["Iceland",0.972],["Norway",0.97],["Switzerland",0.97]],"bottom2023":[["Somalia",0.404],["South Sudan",0.388]],"countries2023":193,"vhhd":[0.797,0.914],"lhd":[0.346,0.507,0.515],"rows":51089,"fellByYear":{"1991":28,"1992":29,"1993":23,"1994":22,"1995":16,"1996":13,"1997":12,"1998":12,"1999":13,"2000":10,"2001":11,"2002":11,"2003":9,"2004":12,"2005":8,"2006":9,"2007":6,"2008":11,"2009":26,"2010":12,"2011":14,"2012":13,"2013":17,"2014":25,"2015":27,"2016":22,"2017":18,"2018":16,"2019":23,"2020":128,"2021":84,"2022":23,"2023":11}}
```

Things to check: a few values (e.g. ISL, SSD, ZZK.WORLD hdi 2019-2023) against the archived `archive/HDR25_Composite_indices_complete_time_series.csv` (Windows-1252) and the live CSV; that aggregates (ZZ codes) are excluded from the counts; the licence quote against https://hdr.undp.org/terms-use; `node scripts/build.mjs` reruns and its HDI recompute check passes (max difference 0.0005).
