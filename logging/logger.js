export const log = async (level, message) => {
  try {
    await fetch("http://20.207.122.201/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ5azk4NzZAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMjAxMywiaWF0IjoxNzc3NzAxMTEzLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYWFhZDMyZWUtOTNlOS00NThjLWE3MjEtMDc4M2U2ZTNiNDg3IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoieWVzZXN3aW5pIGsiLCJzdWIiOiIxMWI3NTZkNy0xNTI3LTRmNWQtYWIzNy0wZjlmOTQ4NTUxOGQifSwiZW1haWwiOiJ5azk4NzZAc3JtaXN0LmVkdS5pbiIsIm5hbWUiOiJ5ZXNlc3dpbmkgayIsInJvbGxObyI6InJhMjMxMTAwMzAyMDI0NSIsImFjY2Vzc0NvZGUiOiJRa2JweEgiLCJjbGllbnRJRCI6IjExYjc1NmQ3LTE1MjctNGY1ZC1hYjM3LTBmOWY5NDg1NTE4ZCIsImNsaWVudFNlY3JldCI6ImFNQUtad3BGUVJjRHZ6REsifQ.Av4ptsgUYibAO7WZjelkZe0VgP-S7MDZHqnA5s0c0kE"
      },
      body: JSON.stringify({
        stack: "frontend",
        level: level,
        package: "component",
        message: message,
      }),
    });
  } catch (e) {
    console.log("log error");
  }
};