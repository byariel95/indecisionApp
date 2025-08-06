import type { IChatMessage } from "@/interfaces/chat-message.interface";
import type { IYesNoResponse } from "@/interfaces/yes-no-response.interface";
import { ref } from "vue";

export function useChat() {

    const messages = ref<IChatMessage[]>([]);


    async function getResponse(): Promise<IYesNoResponse> {

        const resp = await fetch('https://yesno.wtf/api');
        const data = (await resp.json()) as IYesNoResponse;
        return data;

    }


    async function onMessage(text: string) {


        if (text.length === 0) return;


        messages.value.push({
            id: Date.now(),
            message: text,
            itsMine: true,
        });


        if (!text.endsWith('?')) return;

        const { answer, image } = await getResponse();


        messages.value.push({
            id: Date.now(),
            message: answer,
            itsMine: false,
            image,
        });

    }



    return {
        messages,
        onMessage,
    }
} 