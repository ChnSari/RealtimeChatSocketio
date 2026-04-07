

import { useState } from "react";
import styles from "./styles.module.css";
import { sendMessage } from "../socketApi";
import { useChat } from "../context/ChatContext";

function ChatForm() {
	const [message, setMessage] = useState("");


	const handleSubmit = (e) => {
		e.preventDefault();
		if (!message.trim()) return;

		sendMessage(message);
		setMessage("");
	};

	return (
		<div>
			<form onSubmit={handleSubmit}>
				<input
					className={styles.textInput}
					value={message}
					onChange={(e) => setMessage(e.target.value)}
					placeholder="Mesaj Yaz..."
				/>
				<button type="submit" className={styles.sendButton} disabled={!message.trim()}>Gönder</button>
			</form>
		</div>
	);
}

export default ChatForm;

