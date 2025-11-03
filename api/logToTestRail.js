export default async function handler(req, res) {
  const { status, comment } = req.body;

  const TESTRAIL_BASE_URL = process.env.TESTRAIL_BASE_URL;
  const TESTRAIL_USERNAME = process.env.TESTRAIL_USERNAME;
  const TESTRAIL_API_KEY = process.env.TESTRAIL_API_KEY;
  const TESTRAIL_RUN_ID = process.env.TESTRAIL_RUN_ID;
  const TESTRAIL_CASE_ID = process.env.TESTRAIL_CASE_ID;

  const status_id = status === "pass" ? 1 : 5;

  try {
    const response = await fetch(
      `${TESTRAIL_BASE_URL}/index.php?/api/v2/add_result_for_case/${TESTRAIL_RUN_ID}/${TESTRAIL_CASE_ID}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization:
            "Basic " + Buffer.from(`${TESTRAIL_USERNAME}:${TESTRAIL_API_KEY}`).toString("base64"),
        },
        body: JSON.stringify({ status_id, comment }),
      }
    );
    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
