package com.app.ugram.infrastructure.picture;

import com.app.ugram.domain.picture.PictureUploadClient;
import com.app.ugram.domain.picture.PublicationPictureData;
import com.app.ugram.domain.utils.Url;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.DeleteObjectResponse;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectResponse;

import java.io.IOException;

@Configuration
public class S3PictureClient implements PictureUploadClient {
    @Value("${aws.accessKeyId}")
    private String accessKeyId;
    @Value("${aws.secretAccessKey}")
    private String secretAccessKey;
    @Value("${aws.region}")
    private String region;
    @Value("${aws.s3Publications}")
    private String bucketName;

    @Bean
    public S3Client s3Client() {
        return S3Client.builder().region(Region.of(region))
            .credentialsProvider(StaticCredentialsProvider.create(AwsBasicCredentials.create(accessKeyId, secretAccessKey))).build();
    }

    public Url uploadPublicationPicture(PublicationPictureData pictureData) throws IOException {
        String key = getPictureKey(pictureData);
        PutObjectRequest putObjectRequest = PutObjectRequest.builder().bucket(bucketName).key(key).build();

        try {
            PutObjectResponse response = s3Client().putObject(putObjectRequest, RequestBody.fromBytes(pictureData.getData()));
        } catch (Exception e) {
            throw new IOException("Error while uploading file to S3", e);
        }

        return buildS3ResourceUrl(key);
    }

    public void deletePublicationPicture(Url resourceUrl) throws IOException {
        String key = resourceUrl.toString().split("\\.com/")[1];
        DeleteObjectRequest deleteObjectRequest = DeleteObjectRequest.builder()
            .bucket(bucketName)
            .key(key)
            .build();

        try {
            DeleteObjectResponse response = s3Client().deleteObject(deleteObjectRequest);
        } catch (Exception e) {
            throw new IOException("Error while deleting file from S3", e);
        }
    }

    public Url buildS3ResourceUrl(String s3key) {
        return new Url("https://" + bucketName + ".s3." + region + ".amazonaws.com/" + s3key);
    }

    private String getPictureKey(PublicationPictureData pictureData) {
        return switch (pictureData.getPictureType()) {
            case CROPPED -> pictureData.getUserId() + "/" + pictureData.getPublicationId() + "-crop.jpg";
            default -> pictureData.getUserId() + "/" + pictureData.getPublicationId() + ".jpg";
        };
    }
}
