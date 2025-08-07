package com.email.writer.app;


import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Map;

@Service
public class EmailGeneratorService {


    private final WebClient webClient;

    @Value("${gemini.api.url}")
    private String geminiApiUrl;
    @Value("${gemini.api.key}")
    private String geminiApiKey;

    public EmailGeneratorService(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder.build();
    }


    public String generateEmailReply(EmailRequest emailRequest){
        // Build the promt
        String promt = buildPromt(emailRequest);

        // Craft the request -- request will go in the structure (key value pair)
        Map<String, Object> requestBody = Map.of(
                "contents", new Object[]{
                        Map.of("parts",new Object[]{
                                Map.of("text", promt)
                        })
                }
        );
        // Do request and get response(you need api key and url) --> we will use webclient
        String response = webClient.post()
                .uri(geminiApiUrl)                      // just the URL, NO key appended!
                .header("Content-Type", "application/json")
                .header("X-goog-api-key", geminiApiKey) // send key as header
                .bodyValue(requestBody)                 // set your JSON request body
                .retrieve()
                .bodyToMono(String.class)
                .block();

        //Extract and Return a response
        return extractResponseContent(response);
    }

    private String extractResponseContent(String response) {
        try{
            ObjectMapper mapper = new ObjectMapper();
            JsonNode rootNode = mapper.readTree(response);
            return rootNode.path("candidates")
                    .get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();
        } catch (Exception e) {
            return "Error processing request: " + e.getMessage();
        }
    }

    private String buildPromt(EmailRequest emailRequest) {
        StringBuilder promt = new StringBuilder();
        promt.append("Generate a professional reply for the following content assuming that i am giving reply. Don't generate the subject line");
        if(emailRequest.getTone() != null && !emailRequest.getTone().isEmpty()){
            promt.append("Use a ").append(emailRequest.getTone()).append(" tone. ");
        }
        promt.append("\nOriginal email: \n").append(emailRequest.getEmailContent());
        return promt.toString();
    }

}
