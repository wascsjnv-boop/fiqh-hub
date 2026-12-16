// حفظ نتيجة الطالب في Firestore
async function submitExamResult(studentName, score, totalScore = 100, examTitle = "اختبار") {
  try {
    const cleanName = (studentName || "").trim();
    if (!cleanName) {
      throw new Error("اسم الطالب مطلوب");
    }

    const numericScore = Number(score);
    const numericTotal = Number(totalScore) || 100;

    if (Number.isNaN(numericScore)) {
      throw new Error("الدرجة غير صحيحة");
    }

    const docRef = await db.collection("exam_results").add({
      studentName: cleanName,
      score: numericScore,
      totalScore: numericTotal,
      examTitle: examTitle,
      submittedAt: firebase.firestore.FieldValue.serverTimestamp(),
      createdAtClient: new Date().toISOString()
    });

    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("خطأ أثناء إرسال النتيجة:", error);
    return { success: false, error: error.message };
  }
}
