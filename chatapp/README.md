# Real-Time Multi-User Web Chat Application

A lightweight, real-time web-based chat application that allows multiple users to communicate instantly via browser using Java (Spring Boot) backend and WebSocket protocol with a simple HTML, CSS, and JavaScript frontend.

## Features

- Multi-user real-time messaging
- User join/leave notifications
- Message timestamps
- Clean and responsive UI
- Low-latency message broadcasting

## Project Structure

```
chatapp/
├── backend/                 # Spring Boot WebSocket backend
│   ├── src/
│   │   └── main/
│   │       ├── java/com/chatapp/
│   │       │   ├── ChatApplication.java
│   │       │   ├── WebSocketConfig.java
│   │       │   ├── ChatController.java
│   │       │   ├── MessageModel.java
│   │       │   └── WebSocketEventListener.java
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
└── frontend/                # HTML, CSS, JavaScript frontend
    ├── index.html
    ├── style.css
    └── script.js
```

## How to Run

### Backend

1. Navigate to the backend directory:
   ```
   cd chatapp/backend
   ```

2. Build the Spring Boot application:
   ```
   mvn clean install
   ```

3. Run the application:
   ```
   mvn spring-boot:run
   ```

### Frontend

1. Once the backend is running, open the `index.html` file in your browser:
   ```
   cd ../frontend
   ```
   
2. Open `index.html` in your web browser

3. Enter your username and start chatting!

## Testing Multiple Users

To test with multiple users:
1. Open the application in multiple browser tabs or windows
2. Enter different usernames in each tab
3. Start sending messages to see real-time communication

## Technologies Used

- **Backend**: Java, Spring Boot, WebSocket
- **Frontend**: HTML5, CSS3, JavaScript
- **WebSocket Libraries**: SockJS, STOMP.js