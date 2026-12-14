
// META SCHOOL - RESULTS STORAGE SYSTEM

const RESULTS_STORAGE_KEY = "metaSchoolResults";

// Get all saved results
function getAllResults() {
    return JSON.parse(
        localStorage.getItem(RESULTS_STORAGE_KEY) || "[]"
    );
}

// Save all results
function saveAllResults(results) {
    localStorage.setItem(
        RESULTS_STORAGE_KEY,
        JSON.stringify(results)
    );
}

// Generate result ID
function generateResultId() {
    return "RES-" + Date.now() + "-" +
        Math.random().toString(36).substring(2, 7);
}

// Save student results
function saveStudentResult(result) {
    const results = getAllResults();

    const existingIndex = results.findIndex(item =>
        item.studentId === result.studentId &&
        item.academicYear === result.academicYear &&
        item.term === result.term
    );

    const savedResult = {
        ...result,
        id: existingIndex >= 0
            ? results[existingIndex].id
            : generateResultId(),
        updatedAt: new Date().toISOString()
    };

    if (existingIndex >= 0) {
        results[existingIndex] = savedResult;
    } else {
        results.push(savedResult);
    }

    saveAllResults(results);

    return savedResult;
}

// Get published results for a student
function getStudentResults(studentId) {
    return getAllResults().filter(result =>
        result.studentId === studentId &&
        result.status === "published"
    );
}

// Publish a saved result
function publishStudentResult(resultId) {
    const results = getAllResults();

    const result = results.find(item => item.id === resultId);

    if (!result) {
        return false;
    }

    result.status = "published";
    result.publishedAt = new Date().toISOString();

    saveAllResults(results);

    return true;
}

// Delete a result
function deleteStudentResult(resultId) {
    const results = getAllResults();

    const updatedResults = results.filter(
        result => result.id !== resultId
    );

    saveAllResults(updatedResults);

    return updatedResults.length !== results.length;
}
