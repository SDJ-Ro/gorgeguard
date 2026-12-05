const OSV_BATCH_URL = "https://api.osv.dev/v1/querybatch";

export async function scanPackages(packages) {
    const queries = packages.map((pkg) => {
        return {
            version: pkg.version,
            package: {
                name: pkg.name,
                ecosystem: "npm",
            },
        };
    });

    const response = await fetch(OSV_BATCH_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ queries }),
    });

    if (!response.ok) {
        throw new Error(`Error fetching OSV data: ${response.status}`);
    }

    return await response.json();
}