let table;
let points = [];

function preload() {
  table = loadTable(
    "Legacy_Baton_Rouge_Traffic_Incidents_(2021_-_2022)_20251120.csv",
    "csv",
    "header"
  );
}

function setup() {
  createCanvas(800, 600);
  background(240);

  // Collect valid coordinates
  for (let i = 0; i < table.getRowCount(); i++) {
    let lat = table.getNum(i, "LATITUDE");
    let lon = table.getNum(i, "LONGITUDE");

    if (!isNaN(lat) && !isNaN(lon)) {
      points.push({ lat, lon });
    }
  }

  // Find bounding box for scaling
  let minLat = min(points.map(p => p.lat));
  let maxLat = max(points.map(p => p.lat));
  let minLon = min(points.map(p => p.lon));
  let maxLon = max(points.map(p => p.lon));

  // Draw title
  fill(0);
  textSize(20);
  text("Baton Rouge Traffic Incidents (2021–2022)", 20, 30);

  // Draw all points
  noStroke();
  fill(255, 0, 0, 80);

  for (let p of points) {
    let x = map(p.lon, minLon, maxLon, 50, width - 50);
    let y = map(p.lat, maxLat, minLat, 50, height - 50); // inverted y-axis

    ellipse(x, y, 6, 6);
  }

  print("Total incidents with valid coordinates:", points.length);
}

function draw() {

}
