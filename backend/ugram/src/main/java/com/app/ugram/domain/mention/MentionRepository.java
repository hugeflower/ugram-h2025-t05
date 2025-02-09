package com.app.ugram.domain.mention;

import java.util.List;

public interface MentionRepository {
    void createMany(List<Mention> mentions);
}
