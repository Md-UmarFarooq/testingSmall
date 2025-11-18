const { Builder, By } = require("selenium-webdriver");

async function testGoogle() {
    let driver = await new Builder().forBrowser("chrome").build();

    try {
        await driver.get("https://www.google.com");
        
        let title = await driver.getTitle();
        console.log("Page Title:", title);

        if (title.includes("Google")) {
            console.log("TEST PASSED");
        } else {
            console.log("TEST FAILED");
        }

    } finally {
        await driver.quit();
    }
}

testGoogle();