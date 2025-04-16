package com.app.ugram.api.publication.mapper;
import com.app.ugram.api.publication.response.SuggestionResponse;
import java.util.List;

public class SuggestionMapper {
    public static SuggestionResponse from(String suggestion) {
        return new SuggestionResponse(suggestion);
    }

    public static List<SuggestionResponse> from(List<String> suggestions) {
        return suggestions.stream().map(SuggestionMapper::from).toList();
    }
}
