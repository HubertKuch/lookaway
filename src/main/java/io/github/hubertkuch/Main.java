package io.github.hubertkuch;

import io.github.hubertkuch.kona.Kona;
import io.github.hubertkuch.kona.message.KonaController;
import io.github.hubertkuch.kona.message.MessageHandler;

public class Main {
    @KonaController(name = "shutdown")
    public static class ShutdownController {

        @MessageHandler(action = "exit")
        public void shutdown() {
            System.out.println("Exiting");
            System.exit(0);
        }

    }

    public static void main(String[] args) {
        var kona = new Kona.Builder()
                .fullscreen(true)
                .build();

        kona.run();
    }
}