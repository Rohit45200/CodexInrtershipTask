async function downloadSong() {
    const link = document.getElementById("songLink").value.trim();
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "";

    if (link === "") {
        alert("⚠️ Please enter a Spotify link!");
        return;
    }

    // API Request (RapidAPI)
    const url = "https://spotify-downloader9.p.rapidapi.com/download?link=" + encodeURIComponent(link);

    const options = {
        method: "GET",
        headers: {
            "x-rapidapi-key": "YOUR_API_KEY_HERE",
            "x-rapidapi-host": "spotify-downloader9.p.rapidapi.com"
        }
    };

    try {
        const response = await fetch(url, options);
        const data = await response.json();

        if (data.downloadLink) {
            resultDiv.innerHTML = `<a href="${data.downloadLink}" target="_blank">⬇️ Click here to download the song</a>`;
        } else {
            alert("❌ Invalid link or unable to download!");
        }
    } catch (error) {
        alert("⚠️ Something went wrong! Please try again later.");
        console.error(error);
    }
}